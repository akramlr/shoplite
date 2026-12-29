import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, EmptyState } from "../components/ui";
import { ajouterAuPanier } from "../features/cart/cartSlice";
import ProductGrid from "../features/products/ProductGrid";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function FavoritesPage() {
  usePageTitle("Favoris");
  const dispatch = useDispatch();
  const favoris = useSelector((state) => state.favorites.items);
  const enStock = favoris.filter((p) => p.stock > 0);

  function toutAjouter() {
    if (enStock.length === 0) return;
    enStock.forEach((produit) => {
      dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    });
    dispatch(
      afficherToast({
        type: "succes",
        message: `${enStock.length} article(s) en stock ajouté(s) au panier.`,
      })
    );
  }

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Mes favoris ({favoris.length})</h1>
          <p className={styles.subtitle}>
            Retrouvez ici vos coups de cœur sauvegardés.
          </p>
        </div>
        {favoris.length > 0 && (
          <Button onClick={toutAjouter} disabled={enStock.length === 0}>
            Tout ajouter au panier ({enStock.length})
          </Button>
        )}
      </div>

      {favoris.length === 0 ? (
        <EmptyState
          icone="♡"
          titre="Aucun favori pour le moment"
          message="Cliquez sur le cœur d'un produit pour le sauvegarder ici."
          action={
            <Link to="/produits">
              <Button>Parcourir le catalogue</Button>
            </Link>
          }
        />
      ) : (
        <ProductGrid produits={favoris} />
      )}
    </div>
  );
}
