import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, ErrorMessage } from "../components/ui";
import ProductGrid from "../features/products/ProductGrid";
import { fetchAccueil } from "../features/products/productsSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

const ICONES_CATEGORIES = {
  maroquinerie: "👜",
  ceramique: "🏺",
  textile: "🧵",
  cosmetiques: "🌿",
};

export default function HomePage() {
  usePageTitle("Accueil");
  const dispatch = useDispatch();
  const { categories, topProduits, nouveautes, accueilStatut, accueilErreur } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (accueilStatut === "idle") {
      dispatch(fetchAccueil());
    }
  }, [dispatch, accueilStatut]);

  const chargement = accueilStatut === "loading" || accueilStatut === "idle";

  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          L&apos;artisanat marocain authentique, livré chez vous
        </h1>
        <p className={styles.heroText}>
          Découvrez les créations faites main de notre coopérative : maroquinerie en cuir
          tanné végétal, céramique peinte, textiles tissés et cosmétiques naturels.
        </p>
        <div className={styles.heroActions}>
          <Link to="/produits">
            <Button size="lg">Découvrir le catalogue</Button>
          </Link>
          <Link to="/produits?tri=nouveautes">
            <Button variant="secondary" size="lg">
              Voir les nouveautés
            </Button>
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Nos catégories</h2>
        </div>
        <div className={styles.catGrid}>
          {categories.map((cat) => (
            <Link key={cat.id} to={`/produits?cat=${cat.id}`} className={styles.catCard}>
              <span className={styles.catIcon} aria-hidden="true">
                {ICONES_CATEGORIES[cat.slug] ?? "✦"}
              </span>
              <span>{cat.nom}</span>
            </Link>
          ))}
        </div>
      </section>

      {accueilStatut === "failed" ? (
        <ErrorMessage
          message={accueilErreur}
          onRetry={() => dispatch(fetchAccueil())}
        />
      ) : (
        <>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Les mieux notés</h2>
              <Link to="/produits?tri=note_desc">Tout voir →</Link>
            </div>
            <ProductGrid
              produits={topProduits}
              chargement={chargement}
              skeletonCount={8}
            />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Nouveautés</h2>
              <Link to="/produits?tri=nouveautes">Tout voir →</Link>
            </div>
            <ProductGrid
              produits={nouveautes}
              chargement={chargement}
              skeletonCount={8}
            />
          </section>
        </>
      )}
    </div>
  );
}
