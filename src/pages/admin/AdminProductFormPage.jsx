import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ErrorMessage, Skeleton } from "../../components/ui";
import ProductForm from "../../features/admin/ProductForm";
import {
  creerProduit,
  fetchProduitParId,
  modifierProduit,
} from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import { usePageTitle } from "../../utils/usePageTitle";
import AdminNav from "./AdminNav";
import styles from "../Pages.module.css";

export default function AdminProductFormPage() {
  const { id } = useParams();
  const estEdition = Boolean(id);
  usePageTitle(estEdition ? "Modifier un produit" : "Nouveau produit");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    categories,
    produitCourant,
    produitCourantStatut,
    produitCourantErreur,
    mutationStatut,
  } = useSelector((state) => state.products);

  useEffect(() => {
    if (estEdition) {
      const promesse = dispatch(fetchProduitParId(id));
      return () => promesse.abort();
    }
  }, [dispatch, estEdition, id]);

  async function handleSubmit(data) {
    if (estEdition) {
      const res = await dispatch(modifierProduit({ id, data }));
      if (modifierProduit.fulfilled.match(res)) {
        dispatch(afficherToast({ type: "succes", message: "Produit modifié avec succès." }));
        navigate("/admin/produits");
      } else {
        dispatch(afficherToast({ type: "erreur", message: "Échec de la modification." }));
      }
    } else {
      const res = await dispatch(creerProduit(data));
      if (creerProduit.fulfilled.match(res)) {
        dispatch(afficherToast({ type: "succes", message: "Produit créé avec succès." }));
        navigate("/admin/produits");
      } else {
        dispatch(afficherToast({ type: "erreur", message: "Échec de la création." }));
      }
    }
  }

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {estEdition ? `Modifier le produit #${id}` : "Nouveau produit"}
        </h1>
      </div>

      <AdminNav />

      <div className={styles.card} style={{ maxWidth: 680 }}>
        {estEdition && produitCourantStatut === "loading" ? (
          <Skeleton lignes={6} />
        ) : estEdition && produitCourantStatut === "failed" ? (
          <ErrorMessage
            message={produitCourantErreur}
            onRetry={() => dispatch(fetchProduitParId(id))}
          />
        ) : (
          <ProductForm
            initial={estEdition ? produitCourant : null}
            categories={categories}
            loading={mutationStatut === "loading"}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/produits")}
          />
        )}
      </div>
    </div>
  );
}
