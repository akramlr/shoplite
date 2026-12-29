import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Badge, Button, Price, RatingStars } from "../../components/ui";
import { ajouterAuPanier } from "../cart/cartSlice";
import { basculerFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import styles from "./ProductCard.module.css";

export default function ProductCard({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector((state) =>
    state.favorites.items.some((f) => f.id === produit.id)
  );

  const rupture = produit.stock === 0;
  const maxAtteint = !rupture && quantiteDansPanier >= produit.stock;
  const desactive = rupture || maxAtteint;
  const imageSrc =
    produit.images?.[0] || `https://picsum.photos/seed/shoplite-${produit.id}/600/600`;

  function handleAjouter() {
    if (desactive) return;
    dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${produit.titre} ajouté au panier`,
      })
    );
  }

  function handleFavori() {
    dispatch(basculerFavori(produit));
    dispatch(
      afficherToast({
        type: "info",
        message: estFavori
          ? `${produit.titre} retiré des favoris`
          : `${produit.titre} ajouté aux favoris`,
      })
    );
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link to={`/produits/${produit.id}`} aria-label={`Voir ${produit.titre}`}>
          <img
            src={imageSrc}
            alt={produit.titre}
            className={styles.image}
            loading="lazy"
          />
        </Link>
        {rupture && (
          <Badge color="alert" className={styles.stockBadge}>
            Rupture
          </Badge>
        )}
        <button
          type="button"
          className={`${styles.favBtn} ${estFavori ? styles.favActive : ""}`}
          onClick={handleFavori}
          aria-pressed={estFavori}
          aria-label={
            estFavori
              ? `Retirer ${produit.titre} des favoris`
              : `Ajouter ${produit.titre} aux favoris`
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={estFavori ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.4 5 6.5 5c2.2 0 3.7 1.2 5.5 3.1C13.8 6.2 15.3 5 17.5 5 21.6 5 23.5 9.2 21.5 12.5 19 16.5 12 21 12 21z" />
          </svg>
        </button>
      </div>

      <div className={styles.body}>
        <Link to={`/produits/${produit.id}`} className={styles.title}>
          {produit.titre}
        </Link>
        <RatingStars note={produit.note} nbAvis={produit.nbAvis} size="sm" />
        <div className={styles.footer}>
          <Price centimes={produit.prix} size="md" />
          <Button size="sm" onClick={handleAjouter} disabled={desactive}>
            {rupture ? "Rupture" : maxAtteint ? "Max" : "Ajouter"}
          </Button>
        </div>
      </div>
    </article>
  );
}
