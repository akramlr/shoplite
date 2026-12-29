import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button, Price } from "../../components/ui";
import { fermerDrawer } from "../ui/uiSlice";
import { selectItems, selectNombreArticles, selectSousTotal } from "./cartSelectors";
import styles from "./CartDrawer.module.css";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const ouvert = useSelector((state) => state.ui.drawerOuvert);
  const items = useSelector(selectItems);
  const nbArticles = useSelector(selectNombreArticles);
  const sousTotal = useSelector(selectSousTotal);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!ouvert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") dispatch(fermerDrawer());
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [ouvert, dispatch]);

  if (!ouvert) return null;

  function allerVers(chemin) {
    dispatch(fermerDrawer());
    navigate(chemin);
  }

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(fermerDrawer());
      }}
    >
      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Aperçu du panier"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Panier ({nbArticles})</h2>
          <button
            ref={closeRef}
            type="button"
            className={styles.closeBtn}
            onClick={() => dispatch(fermerDrawer())}
            aria-label="Fermer le panier"
          >
            ×
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p>Votre panier est actuellement vide.</p>
              <Button variant="secondary" onClick={() => allerVers("/produits")}>
                Découvrir nos produits
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.item}>
                <img
                  src={item.image || `https://picsum.photos/seed/shoplite-${item.id}/120/120`}
                  alt={item.titre}
                  className={styles.thumb}
                />
                <div className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{item.titre}</span>
                  <span className={styles.itemMeta}>Quantité : {item.quantite}</span>
                </div>
                <Price centimes={item.prix * item.quantite} size="sm" />
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Sous-total</span>
              <Price centimes={sousTotal} size="md" />
            </div>
            <div className={styles.actions}>
              <Button variant="secondary" fullWidth onClick={() => allerVers("/panier")}>
                Voir le panier
              </Button>
              <Button variant="primary" fullWidth onClick={() => allerVers("/commande")}>
                Commander
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
