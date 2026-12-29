import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    basculerFavori(state, action) {
      const produit = action.payload;
      const index = state.items.findIndex((item) => item.id === produit.id);
      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push({
          id: produit.id,
          titre: produit.titre,
          prix: produit.prix,
          stock: produit.stock,
          note: produit.note,
          nbAvis: produit.nbAvis,
          categoryId: produit.categoryId,
          images: produit.images ?? (produit.image ? [produit.image] : []),
        });
      }
    },
    retirerFavori(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    viderFavoris() {
      return initialState;
    },
  },
});

export const { basculerFavori, retirerFavori, viderFavoris } = favoritesSlice.actions;
export default favoritesSlice.reducer;
