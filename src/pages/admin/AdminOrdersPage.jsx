import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ErrorMessage, Select, Skeleton } from "../../components/ui";
import OrdersTable from "../../features/admin/OrdersTable";
import { STATUTS_COMMANDE } from "../../features/orders/orderConstants";
import { fetchToutesCommandes } from "../../features/orders/ordersSlice";
import { usePageTitle } from "../../utils/usePageTitle";
import AdminNav from "./AdminNav";
import styles from "../Pages.module.css";

const FILTRES_STATUT = [{ value: "", label: "Tous les statuts" }, ...STATUTS_COMMANDE];

export default function AdminOrdersPage() {
  usePageTitle("Gestion des commandes");
  const dispatch = useDispatch();
  const { adminItems, adminStatut, adminErreur } = useSelector((state) => state.orders);
  const [filtre, setFiltre] = useState("");

  useEffect(() => {
    dispatch(fetchToutesCommandes());
  }, [dispatch]);

  const filtrees = useMemo(
    () => (filtre ? adminItems.filter((c) => c.statut === filtre) : adminItems),
    [adminItems, filtre]
  );

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Gestion des commandes</h1>
        <div style={{ minWidth: 200 }}>
          <Select
            aria-label="Filtrer par statut"
            options={FILTRES_STATUT}
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
          />
        </div>
      </div>

      <AdminNav />

      {adminStatut === "loading" ? (
        <Skeleton lignes={5} height={54} />
      ) : adminStatut === "failed" ? (
        <ErrorMessage
          message={adminErreur}
          onRetry={() => dispatch(fetchToutesCommandes())}
        />
      ) : (
        <OrdersTable commandes={filtrees} />
      )}
    </div>
  );
}
