import { describe, expect, it } from "vitest";
import cartReducer, {
  ajouterAuPanier,
  ajusterQuantiteStock,
  changerQuantite,
  initialCartState,
  retirerDuPanier,
  retirerPromo,
  viderPanier,
} from "./cartSlice";
import {
  FRAIS_LIVRAISON,
  selectLivraison,
  selectNombreArticles,
  selectRemise,
  selectResteLivraisonGratuite,
  selectSousTotal,
  selectTotal,
} from "./cartSelectors";

const sac = {
  id: 1,
  titre: "Sac en cuir tanné",
  prix: 89000,
  stock: 5,
  images: ["https://example.com/sac.jpg"],
};

const savon = {
  id: 2,
  titre: "Savon noir",
  prix: 4500,
  stock: 3,
  images: ["https://example.com/savon.jpg"],
};

const rupture = {
  id: 3,
  titre: "Produit épuisé",
  prix: 12000,
  stock: 0,
  images: [],
};

describe("cartSlice reducer", () => {
  it("retourne l'état initial vide", () => {
    expect(cartReducer(undefined, { type: "@@init" })).toEqual(initialCartState);
  });

  it("ajoute un produit au panier", () => {
    const state = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: sac, quantite: 2 })
    );
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      id: 1,
      titre: "Sac en cuir tanné",
      prix: 89000,
      quantite: 2,
      stock: 5,
    });
  });

  it("augmente la quantité sans créer de doublon si le produit est déjà présent", () => {
    let state = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: sac, quantite: 1 })
    );
    state = cartReducer(state, ajouterAuPanier({ produit: sac, quantite: 2 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantite).toBe(3);
  });

  it("ne dépasse jamais le stock même après plusieurs ajouts", () => {
    let state = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: savon, quantite: 2 })
    );
    state = cartReducer(state, ajouterAuPanier({ produit: savon, quantite: 5 }));
    expect(state.items[0].quantite).toBe(3);
  });

  it("ignore l'ajout d'un produit en rupture de stock", () => {
    const state = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: rupture, quantite: 1 })
    );
    expect(state.items).toHaveLength(0);
  });

  it("borne changerQuantite entre 1 et le stock disponible", () => {
    const initial = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: savon, quantite: 2 })
    );
    const tropBas = cartReducer(initial, changerQuantite({ id: 2, quantite: 0 }));
    expect(tropBas.items[0].quantite).toBe(1);

    const tropHaut = cartReducer(initial, changerQuantite({ id: 2, quantite: 99 }));
    expect(tropHaut.items[0].quantite).toBe(3);
  });

  it("retire une ligne du panier et ajuste selon le nouveau stock", () => {
    let state = cartReducer(
      initialCartState,
      ajouterAuPanier({ produit: sac, quantite: 4 })
    );
    state = cartReducer(state, ajouterAuPanier({ produit: savon, quantite: 2 }));

    const ajuste = cartReducer(state, ajusterQuantiteStock({ id: 1, stock: 2 }));
    expect(ajuste.items.find((i) => i.id === 1).quantite).toBe(2);

    const retireRupture = cartReducer(ajuste, ajusterQuantiteStock({ id: 2, stock: 0 }));
    expect(retireRupture.items).toHaveLength(1);

    const apresRetrait = cartReducer(retireRupture, retirerDuPanier(1));
    expect(apresRetrait.items).toHaveLength(0);
  });

  it("vide complètement le panier et retire la promo", () => {
    const rempli = {
      items: [{ id: 1, titre: "Sac", prix: 10000, stock: 5, quantite: 1 }],
      promo: { code: "ETUDIANT10", pourcentage: 10 },
      promoStatut: "succeeded",
      promoErreur: null,
    };
    const sansPromo = cartReducer(rempli, retirerPromo());
    expect(sansPromo.promo).toBeNull();
    expect(cartReducer(rempli, viderPanier())).toEqual(initialCartState);
  });
});

describe("cartSelectors", () => {
  const wrap = (cart) => ({ cart });

  it("calcule correctement le nombre d'articles et le sous-total en centimes", () => {
    const state = wrap({
      items: [
        { id: 1, prix: 24900, quantite: 2 },
        { id: 2, prix: 4500, quantite: 3 },
      ],
      promo: null,
    });
    expect(selectNombreArticles(state)).toBe(5);
    expect(selectSousTotal(state)).toBe(63300);
  });

  it("applique les règles de livraison (gratuite vide ou >= 500 MAD, sinon 35 MAD)", () => {
    expect(selectLivraison(wrap({ items: [], promo: null }))).toBe(0);
    expect(
      selectLivraison(wrap({ items: [{ id: 1, prix: 49999, quantite: 1 }], promo: null }))
    ).toBe(FRAIS_LIVRAISON);
    expect(
      selectLivraison(wrap({ items: [{ id: 1, prix: 50000, quantite: 1 }], promo: null }))
    ).toBe(0);
  });

  it("calcule la remise et le total TTC sans erreur d'arrondi", () => {
    const state = wrap({
      items: [
        { id: 1, prix: 89000, quantite: 1 },
        { id: 2, prix: 34900, quantite: 2 },
        { id: 3, prix: 4500, quantite: 3 },
      ],
      promo: { code: "ETUDIANT10", pourcentage: 10 },
    });
    // Sous-total = 89000 + 69800 + 13500 = 172300
    // Livraison = 0 (>= 50000)
    // Remise = 17230
    // Total = 155070 (identique à la maquette 3 !)
    expect(selectSousTotal(state)).toBe(172300);
    expect(selectLivraison(state)).toBe(0);
    expect(selectRemise(state)).toBe(17230);
    expect(selectTotal(state)).toBe(155070);
  });

  it("calcule le montant restant pour atteindre la livraison gratuite", () => {
    expect(selectResteLivraisonGratuite(wrap({ items: [], promo: null }))).toBe(0);
    expect(
      selectResteLivraisonGratuite(
        wrap({ items: [{ id: 1, prix: 38000, quantite: 1 }], promo: null })
      )
    ).toBe(12000);
    expect(
      selectResteLivraisonGratuite(
        wrap({ items: [{ id: 1, prix: 55000, quantite: 1 }], promo: null })
      )
    ).toBe(0);
  });

  it("mémorise le résultat tant que state.cart ne change pas", () => {
    const state = wrap({
      items: [{ id: 1, prix: 10000, quantite: 2 }],
      promo: null,
    });
    const r1 = selectTotal(state);
    const r2 = selectTotal(state);
    expect(r1).toBe(r2);
    expect(r1).toBe(23500);
  });
});
