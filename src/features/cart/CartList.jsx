import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, ConfirmDialog, EmptyState } from "../../components/ui";
import { afficherToast } from "../ui/uiSlice";
import { selectItems } from "./cartSelectors";
import { retirerDuPanier } from "./cartSlice";
import CartItem from "./CartItem";

export default function CartList() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const [aSupprimer, setASupprimer] = useState(null);

  if (items.length === 0) {
    return (
      <EmptyState
        icone="🛒"
        titre="Votre panier est vide"
        message="Découvrez nos créations artisanales et ajoutez vos articles préférés."
        action={
          <Link to="/produits">
            <Button>Découvrir nos produits</Button>
          </Link>
        }
      />
    );
  }

  function confirmerSuppression() {
    if (!aSupprimer) return;
    dispatch(retirerDuPanier(aSupprimer.id));
    dispatch(
      afficherToast({
        type: "info",
        message: `${aSupprimer.titre} retiré du panier`,
      })
    );
    setASupprimer(null);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
      {items.map((item) => (
        <CartItem key={item.id} item={item} onDemandeSuppression={setASupprimer} />
      ))}

      <ConfirmDialog
        ouverte={Boolean(aSupprimer)}
        titre="Retirer du panier"
        message={
          aSupprimer
            ? `Voulez-vous vraiment retirer « ${aSupprimer.titre} » de votre panier ?`
            : ""
        }
        confirmerLabel="Supprimer"
        annulerLabel="Conserver"
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}
