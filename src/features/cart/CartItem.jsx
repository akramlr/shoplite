import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Price, QuantitySelector } from "../../components/ui";
import { formatPrix } from "../../utils/formatPrix";
import { changerQuantite } from "./cartSlice";
import styles from "./CartItem.module.css";

export default function CartItem({ item, onDemandeSuppression }) {
  const dispatch = useDispatch();

  return (
    <article className={styles.row}>
      <Link to={`/produits/${item.id}`}>
        <img
          src={item.image || `https://picsum.photos/seed/shoplite-${item.id}/160/160`}
          alt={item.titre}
          className={styles.thumb}
        />
      </Link>

      <div className={styles.info}>
        <Link to={`/produits/${item.id}`} className={styles.title}>
          {item.titre}
        </Link>
        <span className={styles.unit}>Prix unitaire : {formatPrix(item.prix)}</span>
        <span className={styles.unit}>Stock disponible : {item.stock}</span>
      </div>

      <div className={styles.mobileControls}>
        <QuantitySelector
          value={item.quantite}
          min={1}
          max={item.stock}
          label={`Quantité pour ${item.titre}`}
          onChange={(q) => dispatch(changerQuantite({ id: item.id, quantite: q }))}
          onDecrementAtMin={() => onDemandeSuppression(item)}
        />
        <Price centimes={item.prix * item.quantite} size="md" />
        <button
          type="button"
          className={styles.removeBtn}
          onClick={() => onDemandeSuppression(item)}
          aria-label={`Supprimer ${item.titre} du panier`}
        >
          ×
        </button>
      </div>
    </article>
  );
}
