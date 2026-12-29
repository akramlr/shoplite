import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Price, QuantitySelector, RatingStars } from "../../components/ui";
import { ajouterAuPanier } from "../cart/cartSlice";
import { basculerFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import styles from "./ProductInfo.module.css";

export default function ProductInfo({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector((state) =>
    state.favorites.items.some((f) => f.id === produit.id)
  );

  const stockRestant = Math.max(0, produit.stock - quantiteDansPanier);
  const [quantite, setQuantite] = useState(1);

  useEffect(() => {
    setQuantite(1);
  }, [produit.id]);

  useEffect(() => {
    if (stockRestant > 0 && quantite > stockRestant) {
      setQuantite(stockRestant);
    }
  }, [stockRestant, quantite]);

  function handleAjouter() {
    if (stockRestant <= 0) return;
    dispatch(ajouterAuPanier({ produit, quantite }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${quantite} × ${produit.titre} ajouté au panier`,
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

  let stockTexte;
  let stockClass;
  if (produit.stock === 0) {
    stockTexte = "Rupture de stock";
    stockClass = styles.stockOut;
  } else if (produit.stock <= 5) {
    stockTexte = `Plus que ${produit.stock} en stock !`;
    stockClass = styles.stockLow;
  } else {
    stockTexte = `En stock (${produit.stock} disponibles)`;
    stockClass = styles.stockOk;
  }

  return (
    <div className={styles.info}>
      <h1 className={styles.title}>{produit.titre}</h1>
      <RatingStars note={produit.note} nbAvis={produit.nbAvis} showValue size="lg" />
      <Price centimes={produit.prix} size="lg" />
      <p className={stockClass}>{stockTexte}</p>

      <div className={styles.actions}>
        {stockRestant > 0 && (
          <QuantitySelector
            value={quantite}
            min={1}
            max={stockRestant}
            onChange={setQuantite}
            label="Quantité à ajouter"
          />
        )}
        <Button
          size="lg"
          disabled={produit.stock === 0 || stockRestant === 0}
          onClick={handleAjouter}
        >
          {produit.stock === 0
            ? "Rupture de stock"
            : stockRestant === 0
              ? "Stock déjà dans le panier"
              : "Ajouter au panier"}
        </Button>
        <button
          type="button"
          className={`${styles.favBtn} ${estFavori ? styles.favActive : ""}`}
          onClick={handleFavori}
          aria-pressed={estFavori}
          aria-label={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <svg
            width="20"
            height="20"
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

      {quantiteDansPanier > 0 && (
        <p className={styles.notePanier}>
          Vous avez déjà {quantiteDansPanier} exemplaire(s) de cet article dans votre panier.
        </p>
      )}

      <section className={styles.descSection}>
        <h2 className={styles.descHeading}>Description</h2>
        <p className={styles.descText}>{produit.description}</p>
      </section>
    </div>
  );
}
