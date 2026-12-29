import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, Price } from "../../components/ui";
import { formatPrix } from "../../utils/formatPrix";
import {
  LIVRAISON_GRATUITE_DES,
  selectLivraison,
  selectPromo,
  selectRemise,
  selectResteLivraisonGratuite,
  selectSousTotal,
  selectTotal,
} from "./cartSelectors";
import PromoCodeForm from "./PromoCodeForm";
import styles from "./CartSummary.module.css";

export default function CartSummary({ afficherBouton = true, afficherPromo = true }) {
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const promo = useSelector(selectPromo);
  const total = useSelector(selectTotal);
  const reste = useSelector(selectResteLivraisonGratuite);

  return (
    <aside className={styles.card} aria-label="Récapitulatif du panier">
      <h2 className={styles.title}>Récapitulatif</h2>

      <div className={styles.rows}>
        <div className={styles.row}>
          <span className={styles.label}>Sous-total</span>
          <Price centimes={sousTotal} neutral size="sm" />
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Livraison</span>
          {livraison === 0 ? (
            <span className={styles.free}>Gratuite</span>
          ) : (
            <Price centimes={livraison} neutral size="sm" />
          )}
        </div>
        {promo && remise > 0 && (
          <div className={styles.row}>
            <span className={styles.label}>Remise ({promo.pourcentage} %)</span>
            <span className={styles.discount}>−{formatPrix(remise)}</span>
          </div>
        )}
      </div>

      {afficherPromo && <PromoCodeForm />}

      <div className={styles.totalRow}>
        <span>Total TTC</span>
        <Price centimes={total} size="lg" />
      </div>

      {reste > 0 && (
        <p className={styles.shippingNote}>
          Plus que {formatPrix(reste)} pour la livraison gratuite !
        </p>
      )}

      {afficherBouton && (
        <Link to="/commande" style={{ textDecoration: "none" }}>
          <Button size="lg" fullWidth disabled={sousTotal === 0}>
            Passer la commande
          </Button>
        </Link>
      )}

      <p className={styles.shippingHint}>
        Livraison gratuite dès {formatPrix(LIVRAISON_GRATUITE_DES)}, sinon 35,00 MAD.
      </p>
    </aside>
  );
}
