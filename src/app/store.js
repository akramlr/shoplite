import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { initialCartState } from "../features/cart/cartSlice";
import productsReducer from "../features/products/productsSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import uiReducer from "../features/ui/uiSlice";
import { productsApi } from "../features/products/productsApi";

const CLE = "shoplite";

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return undefined;
    const parsed = JSON.parse(brut);
    if (!parsed || typeof parsed !== "object") return undefined;

    const preloaded = {};
    if (parsed.cart && Array.isArray(parsed.cart.items)) {
      preloaded.cart = {
        ...initialCartState,
        items: parsed.cart.items,
        promo: parsed.cart.promo ?? null,
      };
    }
    if (parsed.auth?.user && typeof parsed.auth.user === "object") {
      const { id, nom, email, role } = parsed.auth.user;
      preloaded.auth = {
        user: { id, nom, email, role },
        statut: "idle",
        erreur: null,
      };
    }
    if (parsed.favorites && Array.isArray(parsed.favorites.items)) {
      preloaded.favorites = { items: parsed.favorites.items };
    }
    return Object.keys(preloaded).length > 0 ? preloaded : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    auth: authReducer,
    orders: ordersReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
  preloadedState: chargerEtat(),
});

let precedent;
store.subscribe(() => {
  const { cart, auth, favorites } = store.getState();
  if (
    cart === precedent?.cart &&
    auth === precedent?.auth &&
    favorites === precedent?.favorites
  ) {
    return;
  }
  precedent = { cart, auth, favorites };
  try {
    const userPropre = auth.user
      ? {
          id: auth.user.id,
          nom: auth.user.nom,
          email: auth.user.email,
          role: auth.user.role,
        }
      : null;
    localStorage.setItem(
      CLE,
      JSON.stringify({
        cart: { items: cart.items, promo: cart.promo },
        auth: { user: userPropre },
        favorites: { items: favorites.items },
      })
    );
  } catch {
    // Stockage plein ou indisponible
  }
});
