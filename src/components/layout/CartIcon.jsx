import { useDispatch, useSelector } from "react-redux";
import { selectNombreArticles } from "../../features/cart/cartSelectors";
import { ouvrirDrawer } from "../../features/ui/uiSlice";
import styles from "./CartIcon.module.css";

export default function CartIcon() {
  const dispatch = useDispatch();
  const nb = useSelector(selectNombreArticles);
  const affiche = nb > 99 ? "99+" : String(nb);

  return (
    <button
      type="button"
      className={styles.btn}
      onClick={() => dispatch(ouvrirDrawer())}
      aria-label={nb > 0 ? `Ouvrir le panier (${nb} articles)` : "Ouvrir le panier"}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
        <path d="M6 6L5 3H2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
      </svg>
      {nb > 0 && (
        <span className={styles.badge} aria-hidden="true">
          {affiche}
        </span>
      )}
    </button>
  );
}
