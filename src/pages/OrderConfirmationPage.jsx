import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Button, ErrorMessage, Price, Skeleton } from "../components/ui";
import OrderStatusBadge from "../features/orders/OrderStatusBadge";
import { fetchCommandeParId } from "../features/orders/ordersSlice";
import { formatDate } from "../utils/formatPrix";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function OrderConfirmationPage() {
  const { id } = useParams();
  usePageTitle(`Confirmation #${id}`);
  const dispatch = useDispatch();
  const { commandeCourante, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!commandeCourante || String(commandeCourante.id) !== String(id)) {
      dispatch(fetchCommandeParId(id));
    }
  }, [dispatch, id, commandeCourante]);

  if (statut === "loading") {
    return (
      <div className="container">
        <Skeleton lignes={6} />
      </div>
    );
  }

  if (statut === "failed") {
    return (
      <div className="container">
        <ErrorMessage message={erreur} onRetry={() => dispatch(fetchCommandeParId(id))} />
      </div>
    );
  }

  const cmd = commandeCourante;

  return (
    <div className="container">
      <div className={styles.card} style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: "3rem", lineHeight: 1 }} aria-hidden="true">
          ✓
        </div>
        <h1 className={styles.pageTitle} style={{ marginTop: "var(--space-2)" }}>
          Merci pour votre commande !
        </h1>
        <p className={styles.subtitle} style={{ marginTop: "var(--space-2)" }}>
          Numéro de commande : <strong>#{id}</strong>
          {cmd?.creeLe ? ` — ${formatDate(cmd.creeLe)}` : ""}
        </p>

        {cmd && (
          <div
            style={{
              textAlign: "left",
              marginTop: "var(--space-6)",
              padding: "var(--space-4)",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--color-surface)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Statut</span>
              <OrderStatusBadge statut={cmd.statut} />
            </div>
            {(cmd.items ?? []).map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)" }}
              >
                <span>
                  {item.titre} × {item.quantite}
                </span>
                <Price centimes={item.prix * item.quantite} neutral size="sm" />
              </div>
            ))}
            <hr style={{ border: 0, borderTop: "1px solid var(--color-border)", width: "100%" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <span>Total TTC</span>
              <Price centimes={cmd.total} size="md" />
            </div>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "var(--space-3)",
            flexWrap: "wrap",
            marginTop: "var(--space-6)",
          }}
        >
          <Link to="/compte/commandes">
            <Button>Voir mes commandes</Button>
          </Link>
          <Link to="/produits">
            <Button variant="secondary">Retour à la boutique</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
