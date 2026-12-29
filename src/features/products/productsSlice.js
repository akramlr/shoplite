import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const PAR_PAGE = 12;

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/categories");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduits = createAsyncThunk(
  "products/fetchProduits",
  async (
    { q = "", cat = "", prixMin = "", prixMax = "", noteMin = "", enStock = false, tri = "", page = 1 },
    { signal, rejectWithValue }
  ) => {
    const params = new URLSearchParams({
      _page: String(page),
      _limit: String(PAR_PAGE),
    });
    if (q) params.set("q", q);
    if (cat) params.set("categoryId", cat);
    if (prixMin !== "" && Number(prixMin) > 0) {
      params.set("prix_gte", String(Math.round(Number(prixMin) * 100)));
    }
    if (prixMax !== "" && Number(prixMax) > 0) {
      params.set("prix_lte", String(Math.round(Number(prixMax) * 100)));
    }
    if (noteMin !== "" && Number(noteMin) > 0) {
      params.set("note_gte", String(noteMin));
    }
    if (enStock) {
      params.set("stock_gte", "1");
    }
    if (tri === "prix_asc") {
      params.set("_sort", "prix");
      params.set("_order", "asc");
    } else if (tri === "prix_desc") {
      params.set("_sort", "prix");
      params.set("_order", "desc");
    } else if (tri === "note_desc") {
      params.set("_sort", "note");
      params.set("_order", "desc");
    } else if (tri === "nouveautes") {
      params.set("_sort", "creeLe");
      params.set("_order", "desc");
    }

    try {
      const { donnees, total } = await requete(`/products?${params.toString()}`, { signal });
      return { items: donnees, total };
    } catch (e) {
      if (e.name === "AbortError") throw e;
      return rejectWithValue(e.message);
    }
  }
);

export const fetchAccueil = createAsyncThunk(
  "products/fetchAccueil",
  async (_, { rejectWithValue }) => {
    try {
      const [topRes, newRes] = await Promise.all([
        requete("/products?_sort=note&_order=desc&_limit=8"),
        requete("/products?_sort=creeLe&_order=desc&_limit=8"),
      ]);
      return {
        topProduits: topRes.donnees,
        nouveautes: newRes.donnees,
      };
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduitParId = createAsyncThunk(
  "products/fetchProduitParId",
  async (id, { signal, rejectWithValue }) => {
    try {
      const { donnees: produit } = await requete(`/products/${id}`, { signal });
      const { donnees: memesCategorie } = await requete(
        `/products?categoryId=${produit.categoryId}&_limit=5`,
        { signal }
      );
      const similaires = memesCategorie
        .filter((p) => String(p.id) !== String(produit.id))
        .slice(0, 4);
      return { produit, similaires };
    } catch (e) {
      if (e.name === "AbortError") throw e;
      if (e.status === 404) return rejectWithValue("NOT_FOUND");
      return rejectWithValue(e.message);
    }
  }
);

export const fetchTousProduitsAdmin = createAsyncThunk(
  "products/fetchTousProduitsAdmin",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/products?_sort=id&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const creerProduit = createAsyncThunk(
  "products/creerProduit",
  async (data, { rejectWithValue }) => {
    try {
      const payload = {
        ...data,
        creeLe: new Date().toISOString().slice(0, 10),
        note: data.note ?? 0,
        nbAvis: data.nbAvis ?? 0,
      };
      const { donnees } = await requete("/products", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const modifierProduit = createAsyncThunk(
  "products/modifierProduit",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const supprimerProduit = createAsyncThunk(
  "products/supprimerProduit",
  async (id, { rejectWithValue }) => {
    try {
      await requete(`/products/${id}`, { method: "DELETE" });
      return id;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  statut: "idle",
  erreur: null,
  categories: [],
  categoriesStatut: "idle",
  topProduits: [],
  nouveautes: [],
  accueilStatut: "idle",
  accueilErreur: null,
  produitCourant: null,
  similaires: [],
  produitCourantStatut: "idle",
  produitCourantErreur: null,
  adminItems: [],
  adminStatut: "idle",
  adminErreur: null,
  mutationStatut: "idle",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatut = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatut = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesStatut = "failed";
      })
      .addCase(fetchProduits.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchProduits.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchProduits.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(fetchAccueil.pending, (state) => {
        state.accueilStatut = "loading";
        state.accueilErreur = null;
      })
      .addCase(fetchAccueil.fulfilled, (state, action) => {
        state.accueilStatut = "succeeded";
        state.topProduits = action.payload.topProduits;
        state.nouveautes = action.payload.nouveautes;
      })
      .addCase(fetchAccueil.rejected, (state, action) => {
        state.accueilStatut = "failed";
        state.accueilErreur = action.payload ?? action.error.message;
      })
      .addCase(fetchProduitParId.pending, (state) => {
        state.produitCourantStatut = "loading";
        state.produitCourantErreur = null;
        state.produitCourant = null;
        state.similaires = [];
      })
      .addCase(fetchProduitParId.fulfilled, (state, action) => {
        state.produitCourantStatut = "succeeded";
        state.produitCourant = action.payload.produit;
        state.similaires = action.payload.similaires;
      })
      .addCase(fetchProduitParId.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.produitCourantStatut = "failed";
        state.produitCourantErreur = action.payload ?? action.error.message;
      })
      .addCase(fetchTousProduitsAdmin.pending, (state) => {
        state.adminStatut = "loading";
        state.adminErreur = null;
      })
      .addCase(fetchTousProduitsAdmin.fulfilled, (state, action) => {
        state.adminStatut = "succeeded";
        state.adminItems = action.payload;
      })
      .addCase(fetchTousProduitsAdmin.rejected, (state, action) => {
        state.adminStatut = "failed";
        state.adminErreur = action.payload ?? action.error.message;
      })
      .addCase(creerProduit.pending, (state) => {
        state.mutationStatut = "loading";
      })
      .addCase(creerProduit.fulfilled, (state, action) => {
        state.mutationStatut = "succeeded";
        state.adminItems.unshift(action.payload);
      })
      .addCase(creerProduit.rejected, (state) => {
        state.mutationStatut = "failed";
      })
      .addCase(modifierProduit.pending, (state) => {
        state.mutationStatut = "loading";
      })
      .addCase(modifierProduit.fulfilled, (state, action) => {
        state.mutationStatut = "succeeded";
        const idx = state.adminItems.findIndex((p) => String(p.id) === String(action.payload.id));
        if (idx !== -1) state.adminItems[idx] = action.payload;
        if (state.produitCourant && String(state.produitCourant.id) === String(action.payload.id)) {
          state.produitCourant = action.payload;
        }
      })
      .addCase(modifierProduit.rejected, (state) => {
        state.mutationStatut = "failed";
      })
      .addCase(supprimerProduit.fulfilled, (state, action) => {
        state.adminItems = state.adminItems.filter((p) => String(p.id) !== String(action.payload));
        state.items = state.items.filter((p) => String(p.id) !== String(action.payload));
      });
  },
});

export default productsSlice.reducer;
