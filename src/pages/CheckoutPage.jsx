import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { Stepper } from "../components/ui";
import CartSummary from "../features/cart/CartSummary";
import { selectItems } from "../features/cart/cartSelectors";
import OrderReview from "../features/orders/OrderReview";
import PaymentForm from "../features/orders/PaymentForm";
import ShippingForm from "../features/orders/ShippingForm";
import { effacerErreurCommande, passerCommande } from "../features/orders/ordersSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

const ETAPES = ["Livraison", "Paiement", "Vérification"];

export default function CheckoutPage() {
  usePageTitle("Commande");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const items = useSelector(selectItems);
  const creationStatut = useSelector((state) => state.orders.creationStatut);
  const creationErreur = useSelector((state) => state.orders.creationErreur);

  const [etape, setEtape] = useState(0);
  const [commandeReussie, setCommandeReussie] = useState(false);
  const [adresse, setAdresse] = useState({
    nom: user?.nom ?? "",
    adresse: "",
    ville: "Casablanca",
    codePostal: "",
    telephone: "",
  });
  const [modePaiement, setModePaiement] = useState("livraison");
  const [carte, setCarte] = useState({
    titulaire: user?.nom ?? "",
    numero: "",
    expiration: "",
    cvv: "",
  });

  useEffect(() => {
    dispatch(effacerErreurCommande());
  }, [dispatch]);

  if (items.length === 0 && !commandeReussie) {
    return <Navigate to="/panier" replace />;
  }

  async function confirmer() {
    const res = await dispatch(
      passerCommande({
        adresse,
        paiement: modePaiement,
      })
    );
    if (passerCommande.fulfilled.match(res)) {
      setCommandeReussie(true);
      dispatch(
        afficherToast({
          type: "succes",
          message: `Commande #${res.payload.id} confirmée !`,
        })
      );
      navigate(`/commande/confirmation/${res.payload.id}`, { replace: true });
    }
  }

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Tunnel de commande</h1>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto var(--space-6)" }}>
        <Stepper etapes={ETAPES} etapeCourante={etape} />
      </div>

      <div className={styles.twoCol}>
        <div className={styles.card}>
          {etape === 0 && (
            <ShippingForm
              valeurs={adresse}
              onChange={setAdresse}
              onRetour={() => navigate("/panier")}
              onSuivant={() => setEtape(1)}
            />
          )}
          {etape === 1 && (
            <PaymentForm
              mode={modePaiement}
              onModeChange={setModePaiement}
              carte={carte}
              onCarteChange={setCarte}
              onRetour={() => setEtape(0)}
              onSuivant={() => setEtape(2)}
            />
          )}
          {etape === 2 && (
            <OrderReview
              adresse={adresse}
              paiement={modePaiement}
              erreur={creationErreur}
              loading={creationStatut === "loading"}
              onRetour={() => setEtape(1)}
              onConfirmer={confirmer}
            />
          )}
        </div>
        <CartSummary afficherBouton={false} afficherPromo={false} />
      </div>
    </div>
  );
}
