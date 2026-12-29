import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button } from "../components/ui";
import CartList from "../features/cart/CartList";
import CartSummary from "../features/cart/CartSummary";
import { selectNombreArticles } from "../features/cart/cartSelectors";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function CartPage() {
  usePageTitle("Panier");
  const nbArticles = useSelector(selectNombreArticles);

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          Mon panier {nbArticles > 0 ? `(${nbArticles} article${nbArticles > 1 ? "s" : ""})` : ""}
        </h1>
      </div>

      {nbArticles === 0 ? (
        <CartList />
      ) : (
        <div className={styles.twoCol}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <CartList />
            <div>
              <Link to="/produits">
                <Button variant="secondary">← Continuer mes achats</Button>
              </Link>
            </div>
          </div>
          <CartSummary />
        </div>
      )}
    </div>
  );
}
