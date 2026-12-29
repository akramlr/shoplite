import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  toasts: [],
  drawerOuvert: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    afficherToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ type = "info", message }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
          },
        };
      },
    },
    retirerToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    ouvrirDrawer(state) {
      state.drawerOuvert = true;
    },
    fermerDrawer(state) {
      state.drawerOuvert = false;
    },
    basculerDrawer(state) {
      state.drawerOuvert = !state.drawerOuvert;
    },
  },
});

export const { afficherToast, retirerToast, ouvrirDrawer, fermerDrawer, basculerDrawer } =
  uiSlice.actions;

export default uiSlice.reducer;
