import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, ConfirmDialog, ErrorMessage, Skeleton } from "../../components/ui";
import ProductTable from "../../features/admin/ProductTable";
import {
  fetchTousProduitsAdmin,
  supprimerProduit,
} from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import { usePageTitle } from "../../utils/usePageTitle";
import AdminNav from "./AdminNav";
import styles from "../Pages.module.css";

export default function AdminProductsPage() {
  usePageTitle("Gestion des produits");
  const dispatch = useDispatch();
  const { adminItems, adminStatut, adminErreur, categories } = useSelector(
    (state) => state.products
  );
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  useEffect(() => {
    dispatch(fetchTousProduitsAdmin());
  }, [dispatch]);

  async function confirmerSuppression() {
    if (!aSupprimer) return;
    setSuppressionEnCours(true);
    const res = await dispatch(supprimerProduit(aSupprimer.id));
    setSuppressionEnCours(false);
    if (supprimerProduit.fulfilled.match(res)) {
      dispatch(
        afficherToast({
          type: "succes",
          message: `« ${aSupprimer.titre} » supprimé.`,
        })
      );
      setASupprimer(null);
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: "Impossible de supprimer le produit.",
        })
      );
    }
  }

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Gestion des produits</h1>
        <Link to="/admin/produits/nouveau">
          <Button>+ Nouveau produit</Button>
        </Link>
      </div>

      <AdminNav />

      {adminStatut === "loading" ? (
        <Skeleton lignes={6} height={46} />
      ) : adminStatut === "failed" ? (
        <ErrorMessage
          message={adminErreur}
          onRetry={() => dispatch(fetchTousProduitsAdmin())}
        />
      ) : (
        <ProductTable
          produits={adminItems}
          categories={categories}
          onSupprimer={setASupprimer}
        />
      )}

      <ConfirmDialog
        ouverte={Boolean(aSupprimer)}
        titre="Supprimer le produit"
        message={
          aSupprimer
            ? `Voulez-vous vraiment supprimer définitivement « ${aSupprimer.titre} » ?`
            : ""
        }
        confirmerLabel="Supprimer"
        loading={suppressionEnCours}
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}
