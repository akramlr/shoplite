import { useSelector } from "react-redux";
import { Button, Price } from "../../components/ui";
import { formatPrix } from "../../utils/formatPrix";
import {
  selectItems,
  selectLivraison,
  selectPromo,
  selectRemise,
  selectSousTotal,
  selectTotal,
} from "../cart/cartSelectors";
import styles from "./CheckoutForms.module.css";

export default function OrderReview({
  adresse,
  paiement,
  erreur,
  loading,
  onConfirmer,
  onRetour,
}) {
  const items = useSelector(selectItems);
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const promo = useSelector(selectPromo);
  const total = useSelector(selectTotal);

  return (
    <div className={styles.form}>
      <h2 className={styles.heading}>Vérification de votre commande</h2>

      {erreur && (
        <div className={styles.errorBox} role="alert">
          {erreur}
        </div>
      )}

      <div className={styles.reviewSection}>
        <h3 className={styles.reviewTitle}>Livraison</h3>
        <p className={styles.reviewText}>
          {adresse.nom} — {adresse.adresse}, {adresse.codePostal} {adresse.ville}
        </p>
        <p className={styles.reviewText}>Téléphone : {adresse.telephone}</p>
      </div>

      <div className={styles.reviewSection}>
        <h3 className={styles.reviewTitle}>Paiement</h3>
        <p className={styles.reviewText}>
          {paiement === "carte"
            ? "Carte bancaire (simulée — aucune donnée stockée)"
            : "Paiement à la livraison"}
        </p>
      </div>

      <div className={styles.reviewSection}>
        <h3 className={styles.reviewTitle}>Articles ({items.length})</h3>
        {items.map((item) => (
          <div key={item.id} className={styles.itemRow}>
            <span>
              {item.titre} × {item.quantite}
            </span>
            <Price centimes={item.prix * item.quantite} neutral size="sm" />
          </div>
        ))}
        <hr style={{ border: 0, borderTop: "1px solid var(--color-border-subtle)", width: "100%" }} />
        <div className={styles.itemRow}>
          <span className={styles.reviewText}>Sous-total</span>
          <Price centimes={sousTotal} neutral size="sm" />
        </div>
        <div className={styles.itemRow}>
          <span className={styles.reviewText}>Livraison</span>
          <span>{livraison === 0 ? "Gratuite" : formatPrix(livraison)}</span>
        </div>
        {promo && remise > 0 && (
          <div className={styles.itemRow}>
            <span className={styles.reviewText}>Remise ({promo.code})</span>
            <span>−{formatPrix(remise)}</span>
          </div>
        )}
        <div className={styles.itemRow} style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
          <span>Total TTC</span>
          <Price centimes={total} size="md" />
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onRetour} disabled={loading}>
          ← Retour
        </Button>
        <Button type="button" size="lg" loading={loading} onClick={onConfirmer}>
          Confirmer la commande
        </Button>
      </div>
    </div>
  );
}
