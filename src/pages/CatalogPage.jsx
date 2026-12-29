import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { Button, EmptyState, ErrorMessage, Pagination } from "../components/ui";
import ProductFilters from "../features/products/ProductFilters";
import ProductGrid from "../features/products/ProductGrid";
import SortSelect from "../features/products/SortSelect";
import { PAR_PAGE, fetchProduits } from "../features/products/productsSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function CatalogPage() {
  usePageTitle("Catalogue");
  const [params, setParams] = useSearchParams();
  const [filtresMobiles, setFiltresMobiles] = useState(false);
  const dispatch = useDispatch();
  const { items, total, statut, erreur } = useSelector((state) => state.products);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") === "1";
  const tri = params.get("tri") ?? "";
  const page = Math.max(1, Number(params.get("page") ?? 1));

  useEffect(() => {
    const promesse = dispatch(
      fetchProduits({ q, cat, prixMin, prixMax, noteMin, enStock, tri, page })
    );
    return () => promesse.abort();
  }, [dispatch, q, cat, prixMin, prixMax, noteMin, enStock, tri, page]);

  useEffect(() => {
    if (!filtresMobiles) return;
    function onKey(e) {
      if (e.key === "Escape") setFiltresMobiles(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [filtresMobiles]);

  function changerTri(valeur) {
    const next = new URLSearchParams(params);
    if (valeur) next.set("tri", valeur);
    else next.delete("tri");
    next.set("page", "1");
    setParams(next);
  }

  function changerPage(n) {
    const next = new URLSearchParams(params);
    next.set("page", String(n));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reinitialiserTout() {
    setParams(new URLSearchParams());
  }

  const totalPages = Math.ceil(total / PAR_PAGE);

  return (
    <div className="container">
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Produits</span>
        {q && (
          <>
            <span aria-hidden="true">/</span>
            <span>Recherche : « {q} »</span>
          </>
        )}
      </nav>

      <div className={styles.catalogLayout}>
        <div className={styles.filtersDesktop}>
          <ProductFilters />
        </div>

        <div>
          <div className={styles.catalogToolbar}>
            <div>
              <h1 className={styles.pageTitle} style={{ fontSize: "var(--text-xl)" }}>
                {statut === "loading" ? "Chargement…" : `${total} produit${total > 1 ? "s" : ""}`}
              </h1>
            </div>
            <div className={styles.toolbarRight}>
              <Button
                variant="secondary"
                className={styles.filtersMobileBtn}
                onClick={() => setFiltresMobiles(true)}
              >
                Filtres
              </Button>
              <SortSelect value={tri} onChange={changerTri} />
            </div>
          </div>

          {statut === "failed" ? (
            <ErrorMessage
              message={erreur}
              onRetry={() =>
                dispatch(
                  fetchProduits({ q, cat, prixMin, prixMax, noteMin, enStock, tri, page })
                )
              }
            />
          ) : statut === "succeeded" && items.length === 0 ? (
            <EmptyState
              icone="🔍"
              titre="Aucun produit ne correspond"
              message="Essayez d'élargir vos critères de recherche ou de réinitialiser les filtres."
              action={
                <Button variant="secondary" onClick={reinitialiserTout}>
                  Réinitialiser les filtres
                </Button>
              }
            />
          ) : (
            <>
              <ProductGrid
                produits={items}
                chargement={statut === "loading" || statut === "idle"}
                skeletonCount={12}
                variant="catalog"
              />
              <Pagination page={page} totalPages={totalPages} onChange={changerPage} />
            </>
          )}
        </div>
      </div>

      {filtresMobiles && (
        <div
          className={styles.drawerBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) setFiltresMobiles(false);
          }}
        >
          <div className={styles.drawerPanel} role="dialog" aria-modal="true" aria-label="Filtres">
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button variant="ghost" size="sm" onClick={() => setFiltresMobiles(false)}>
                Fermer ✕
              </Button>
            </div>
            <ProductFilters onCloseMobile={() => setFiltresMobiles(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
