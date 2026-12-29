import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Button, EmptyState, ErrorMessage, Skeleton } from "../components/ui";
import ProductGallery from "../features/products/ProductGallery";
import ProductInfo from "../features/products/ProductInfo";
import RelatedProducts from "../features/products/RelatedProducts";
import { fetchProduitParId } from "../features/products/productsSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    produitCourant,
    similaires,
    produitCourantStatut,
    produitCourantErreur,
    categories,
  } = useSelector((state) => state.products);

  usePageTitle(produitCourant?.titre ?? "Fiche produit");

  useEffect(() => {
    const promesse = dispatch(fetchProduitParId(id));
    return () => promesse.abort();
  }, [dispatch, id]);

  if (produitCourantStatut === "loading" || produitCourantStatut === "idle") {
    return (
      <div className="container">
        <div className={styles.productLayout}>
          <Skeleton forme="rect" height={420} />
          <Skeleton lignes={6} />
        </div>
      </div>
    );
  }

  if (produitCourantStatut === "failed") {
    if (produitCourantErreur === "NOT_FOUND") {
      return (
        <div className="container">
          <EmptyState
            icone="404"
            titre="Produit introuvable"
            message="Ce produit n'existe pas ou n'est plus disponible dans notre catalogue."
            action={
              <Link to="/produits">
                <Button>Retour au catalogue</Button>
              </Link>
            }
          />
        </div>
      );
    }
    return (
      <div className="container">
        <ErrorMessage
          message={produitCourantErreur}
          onRetry={() => dispatch(fetchProduitParId(id))}
        />
      </div>
    );
  }

  if (!produitCourant) return null;

  const categorie = categories.find((c) => Number(c.id) === Number(produitCourant.categoryId));

  return (
    <div className="container">
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true">/</span>
        {categorie ? (
          <>
            <Link to={`/produits?cat=${categorie.id}`}>{categorie.nom}</Link>
            <span aria-hidden="true">/</span>
          </>
        ) : (
          <>
            <Link to="/produits">Produits</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{produitCourant.titre}</span>
      </nav>

      <div className={styles.productLayout}>
        <ProductGallery images={produitCourant.images} titre={produitCourant.titre} />
        <ProductInfo produit={produitCourant} />
      </div>

      <RelatedProducts produits={similaires} />
    </div>
  );
}
