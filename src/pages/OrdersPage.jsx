import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, EmptyState, ErrorMessage, Skeleton } from "../components/ui";
import OrderCard from "../features/orders/OrderCard";
import { fetchCommandesUtilisateur } from "../features/orders/ordersSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function OrdersPage() {
  usePageTitle("Mes commandes");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { items, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCommandesUtilisateur(user.id));
    }
  }, [dispatch, user?.id]);

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Mes commandes</h1>
          <p className={styles.subtitle}>
            Cliquez sur une commande pour afficher son détail.
          </p>
        </div>
        <Link to="/compte">
          <Button variant="secondary">← Mon compte</Button>
        </Link>
      </div>

      {statut === "loading" ? (
        <Skeleton lignes={4} height={68} />
      ) : statut === "failed" ? (
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchCommandesUtilisateur(user.id))}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icone="📦"
          titre="Aucune commande pour le moment"
          message="Vos commandes passées apparaîtront ici avec leur statut de livraison."
          action={
            <Link to="/produits">
              <Button>Découvrir le catalogue</Button>
            </Link>
          }
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {items.map((commande) => (
            <OrderCard key={commande.id} commande={commande} />
          ))}
        </div>
      )}
    </div>
  );
}
