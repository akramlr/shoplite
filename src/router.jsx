import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import AdminRoute from "./features/auth/AdminRoute";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import FavoritesPage from "./pages/FavoritesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import AccountPage from "./pages/AccountPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminProductFormPage from "./pages/admin/AdminProductFormPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import DevUiPage from "./pages/DevUiPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/produits", element: <CatalogPage /> },
      { path: "/produits/:id", element: <ProductPage /> },
      { path: "/panier", element: <CartPage /> },
      { path: "/favoris", element: <FavoritesPage /> },
      { path: "/connexion", element: <LoginPage /> },
      { path: "/inscription", element: <RegisterPage /> },
      { path: "/dev/ui", element: <DevUiPage /> },
      {
        path: "/commande",
        element: (
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/commande/confirmation/:id",
        element: (
          <ProtectedRoute>
            <OrderConfirmationPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/compte",
        element: (
          <ProtectedRoute>
            <AccountPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/compte/commandes",
        element: (
          <ProtectedRoute>
            <OrdersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin",
        element: (
          <AdminRoute>
            <AdminDashboardPage />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/produits",
        element: (
          <AdminRoute>
            <AdminProductsPage />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/produits/nouveau",
        element: (
          <AdminRoute>
            <AdminProductFormPage />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/produits/:id",
        element: (
          <AdminRoute>
            <AdminProductFormPage />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/commandes",
        element: (
          <AdminRoute>
            <AdminOrdersPage />
          </AdminRoute>
        ),
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
