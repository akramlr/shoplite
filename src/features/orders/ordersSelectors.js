import { createSelector } from "@reduxjs/toolkit";

export const selectAdminOrders = (state) => state.orders.adminItems;
export const selectAdminProducts = (state) => state.products.adminItems;

export const selectCommandesValides = createSelector([selectAdminOrders], (orders) =>
  orders.filter((o) => o.statut !== "annulee")
);

export const selectChiffreAffaires = createSelector([selectCommandesValides], (orders) =>
  orders.reduce((sum, o) => sum + (o.total ?? 0), 0)
);

export const selectNombreCommandes = createSelector([selectAdminOrders], (orders) => orders.length);

export const selectPanierMoyen = createSelector(
  [selectChiffreAffaires, selectCommandesValides],
  (ca, valides) => (valides.length === 0 ? 0 : Math.round(ca / valides.length))
);

export const selectProduitsEnRupture = createSelector([selectAdminProducts], (products) =>
  products.filter((p) => p.stock === 0).length
);
