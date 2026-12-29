import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import { fetchCategories } from "../../features/products/productsSlice";
import ToastContainer from "../../features/ui/ToastContainer";
import CartDrawer from "../../features/cart/CartDrawer";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./Layout.module.css";

export default function Layout() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const categoriesStatut = useSelector((state) => state.products.categoriesStatut);

  useEffect(() => {
    if (categoriesStatut === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, categoriesStatut]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
      <CartDrawer />
    </div>
  );
}
