import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";
import {
  selectItems,
  selectLivraison,
  selectPromo,
  selectRemise,
  selectSousTotal,
  selectTotal,
} from "../cart/cartSelectors";
import { ajusterQuantiteStock, viderPanier } from "../cart/cartSlice";

export const passerCommande = createAsyncThunk(
  "orders/passerCommande",
  async ({ adresse, paiement }, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    const user = state.auth.user;
    const cartItems = selectItems(state);
    if (!user) return rejectWithValue("Vous devez être connecté pour commander.");
    if (cartItems.length === 0) return rejectWithValue("Votre panier est vide.");

    try {
      // 1. Revérification du stock avant l'envoi
      const verifications = await Promise.all(
        cartItems.map(async (item) => {
          const { donnees: produit } = await requete(`/products/${item.id}`);
          return { item, produit };
        })
      );

      const problemes = [];
      for (const { item, produit } of verifications) {
        if (produit.stock < item.quantite) {
          dispatch(ajusterQuantiteStock({ id: item.id, stock: produit.stock }));
          if (produit.stock === 0) {
            problemes.push(`« ${item.titre} » est en rupture de stock et a été retiré du panier.`);
          } else {
            problemes.push(
              `« ${item.titre} » : seulement ${produit.stock} exemplaire(s) disponible(s). Votre panier a été ajusté.`
            );
          }
        }
      }
      if (problemes.length > 0) {
        return rejectWithValue(problemes.join(" "));
      }

      // 2. Création de la commande (titres et prix recopiés, aucune donnée de carte)
      const promo = selectPromo(state);
      const commandePayload = {
        userId: user.id,
        items: cartItems.map((i) => ({
          productId: i.id,
          titre: i.titre,
          prix: i.prix,
          quantite: i.quantite,
        })),
        adresse,
        paiement,
        sousTotal: selectSousTotal(state),
        livraison: selectLivraison(state),
        remise: selectRemise(state),
        promoCode: promo?.code ?? null,
        total: selectTotal(state),
        statut: "en_attente",
        creeLe: new Date().toISOString(),
      };

      const { donnees: commande } = await requete("/orders", {
        method: "POST",
        body: JSON.stringify(commandePayload),
      });

      // 3. Décrémentation du stock de chaque produit
      await Promise.all(
        verifications.map(({ item, produit }) =>
          requete(`/products/${item.id}`, {
            method: "PATCH",
            body: JSON.stringify({ stock: Math.max(0, produit.stock - item.quantite) }),
          })
        )
      );

      // 4. Vider le panier
      dispatch(viderPanier());
      return commande;
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de valider la commande.");
    }
  }
);

export const fetchCommandesUtilisateur = createAsyncThunk(
  "orders/fetchCommandesUtilisateur",
  async (userId, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(
        `/orders?userId=${encodeURIComponent(userId)}&_sort=creeLe&_order=desc`
      );
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchCommandeParId = createAsyncThunk(
  "orders/fetchCommandeParId",
  async (id, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/orders/${id}`);
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchToutesCommandes = createAsyncThunk(
  "orders/fetchToutesCommandes",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/orders?_sort=creeLe&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const changerStatutCommande = createAsyncThunk(
  "orders/changerStatutCommande",
  async ({ id, statut, ancienStatut, items }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ statut }),
      });

      // Annuler une commande remet les produits en stock
      if (statut === "annulee" && ancienStatut !== "annulee" && Array.isArray(items)) {
        await Promise.all(
          items.map(async (item) => {
            try {
              const { donnees: produit } = await requete(`/products/${item.productId}`);
              await requete(`/products/${item.productId}`, {
                method: "PATCH",
                body: JSON.stringify({ stock: produit.stock + item.quantite }),
              });
            } catch {
              // Le produit a peut-être été supprimé entre temps
            }
          })
        );
      }

      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  items: [],
  commandeCourante: null,
  statut: "idle",
  erreur: null,
  creationStatut: "idle",
  creationErreur: null,
  adminItems: [],
  adminStatut: "idle",
  adminErreur: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    effacerErreurCommande(state) {
      state.creationErreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(passerCommande.pending, (state) => {
        state.creationStatut = "loading";
        state.creationErreur = null;
      })
      .addCase(passerCommande.fulfilled, (state, action) => {
        state.creationStatut = "succeeded";
        state.commandeCourante = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(passerCommande.rejected, (state, action) => {
        state.creationStatut = "failed";
        state.creationErreur = action.payload ?? action.error.message;
      })
      .addCase(fetchCommandesUtilisateur.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandesUtilisateur.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCommandesUtilisateur.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(fetchCommandeParId.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandeParId.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.commandeCourante = action.payload;
      })
      .addCase(fetchCommandeParId.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(fetchToutesCommandes.pending, (state) => {
        state.adminStatut = "loading";
        state.adminErreur = null;
      })
      .addCase(fetchToutesCommandes.fulfilled, (state, action) => {
        state.adminStatut = "succeeded";
        state.adminItems = action.payload;
      })
      .addCase(fetchToutesCommandes.rejected, (state, action) => {
        state.adminStatut = "failed";
        state.adminErreur = action.payload ?? action.error.message;
      })
      .addCase(changerStatutCommande.fulfilled, (state, action) => {
        const idx = state.adminItems.findIndex((o) => String(o.id) === String(action.payload.id));
        if (idx !== -1) state.adminItems[idx] = action.payload;
        const userIdx = state.items.findIndex((o) => String(o.id) === String(action.payload.id));
        if (userIdx !== -1) state.items[userIdx] = action.payload;
      });
  },
});

export const { effacerErreurCommande } = ordersSlice.actions;
export default ordersSlice.reducer;
