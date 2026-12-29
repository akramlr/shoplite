import { useState } from "react";
import { useDispatch } from "react-redux";
import { requete } from "../../app/api";
import { Button, Price } from "../../components/ui";
import { formatDate } from "../../utils/formatPrix";
import { ajouterAuPanier } from "../cart/cartSlice";
import { afficherToast } from "../ui/uiSlice";
import OrderStatusBadge from "./OrderStatusBadge";
import styles from "./OrderCard.module.css";

export default function OrderCard({ commande }) {
  const dispatch = useDispatch();
  const [deplie, setDeplie] = useState(false);
  const [recommanding, setRecommanding] = useState(false);

  async function commanderANouveau() {
    setRecommanding(true);
    let ajoutes = 0;
    let indisponibles = 0;
    try {
      for (const item of commande.items ?? []) {
        try {
          const { donnees: produit } = await requete(`/products/${item.productId}`);
          if (produit && produit.stock > 0) {
            dispatch(
              ajouterAuPanier({
                produit,
                quantite: Math.min(item.quantite, produit.stock),
              })
            );
            ajoutes += 1;
          } else {
            indisponibles += 1;
          }
        } catch {
          indisponibles += 1;
        }
      }
      if (ajoutes > 0) {
        dispatch(
          afficherToast({
            type: "succes",
            message: `${ajoutes} article(s) ajouté(s) au panier${
              indisponibles > 0 ? ` (${indisponibles} indisponible(s))` : ""
            }.`,
          })
        );
      } else {
        dispatch(
          afficherToast({
            type: "erreur",
            message: "Aucun article de cette commande n'est actuellement en stock.",
          })
        );
      }
    } finally {
      setRecommanding(false);
    }
  }

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.header}
        onClick={() => setDeplie((v) => !v)}
        aria-expanded={deplie}
      >
        <div className={styles.meta}>
          <span className={styles.num}>Commande #{commande.id}</span>
          <span className={styles.date}>{formatDate(commande.creeLe)}</span>
        </div>
        <div className={styles.right}>
          <OrderStatusBadge statut={commande.statut} />
          <Price centimes={commande.total} size="md" />
          <span aria-hidden="true">{deplie ? "▴" : "▾"}</span>
        </div>
      </button>

      {deplie && (
        <div className={styles.body}>
          <div className={styles.itemList}>
            {(commande.items ?? []).map((item, idx) => (
              <div key={`${item.productId}-${idx}`} className={styles.itemRow}>
                <span>
                  {item.titre} × {item.quantite}
                </span>
                <Price centimes={item.prix * item.quantite} neutral size="sm" />
              </div>
            ))}
          </div>

          {commande.adresse && (
            <p className={styles.addr}>
              Livraison : {commande.adresse.nom}, {commande.adresse.adresse},{" "}
              {commande.adresse.codePostal} {commande.adresse.ville} ({commande.adresse.telephone})
            </p>
          )}

          <div className={styles.footer}>
            <span className={styles.addr}>
              Paiement :{" "}
              {commande.paiement === "carte" ? "Carte bancaire" : "À la livraison"}
            </span>
            <Button
              variant="secondary"
              size="sm"
              loading={recommanding}
              onClick={commanderANouveau}
            >
              Commander à nouveau
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
