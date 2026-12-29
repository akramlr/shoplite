// Échauffement (section 6.13) — Redux "à la main" sans bibliothèque externe
// Exécuter avec : node echauffement/demo.js

function createStore(reducer) {
  let state = reducer(undefined, { type: "@@init" });
  const abonnes = [];
  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      abonnes.forEach((f) => f());
    },
    subscribe(f) {
      abonnes.push(f);
      return () => {
        const idx = abonnes.indexOf(f);
        if (idx !== -1) abonnes.splice(idx, 1);
      };
    },
  };
}

function panierReducer(state = { items: [] }, action) {
  switch (action.type) {
    case "panier/ajouter": {
      const { id, titre, prix, quantite = 1 } = action.payload;
      const existant = state.items.find((i) => i.id === id);
      if (existant) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantite: i.quantite + quantite } : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { id, titre, prix, quantite }],
      };
    }
    case "panier/changerQuantite": {
      const { id, quantite } = action.payload;
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantite: Math.max(1, quantite) } : i
        ),
      };
    }
    case "panier/retirer":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };
    default:
      return state;
  }
}

const store = createStore(panierReducer);
store.subscribe(() => console.log("Nouvel état :", JSON.stringify(store.getState())));

store.dispatch({
  type: "panier/ajouter",
  payload: { id: 1, titre: "Sac en cuir tanné", prix: 89000, quantite: 1 },
});
store.dispatch({
  type: "panier/ajouter",
  payload: { id: 2, titre: "Tajine décoratif", prix: 34900, quantite: 2 },
});
store.dispatch({
  type: "panier/changerQuantite",
  payload: { id: 2, quantite: 3 },
});
store.dispatch({ type: "panier/retirer", payload: 1 });
