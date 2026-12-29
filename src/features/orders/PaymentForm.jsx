import { useState } from "react";
import { Button, Input } from "../../components/ui";
import {
  formaterExpiration,
  formaterNumeroCarte,
  validerPaiement,
} from "../../utils/validation";
import styles from "./CheckoutForms.module.css";

export default function PaymentForm({
  mode,
  onModeChange,
  carte,
  onCarteChange,
  onSuivant,
  onRetour,
}) {
  const [erreurs, setErreurs] = useState({});

  function majCarte(champ, valeur) {
    onCarteChange({ ...carte, [champ]: valeur });
    if (erreurs[champ]) setErreurs((prev) => ({ ...prev, [champ]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validerPaiement(mode, carte);
    setErreurs(errs);
    if (Object.keys(errs).length === 0) {
      onSuivant();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Mode de paiement (simulé)</h2>

      <label
        className={`${styles.radioCard} ${mode === "livraison" ? styles.radioCardActive : ""}`}
      >
        <input
          type="radio"
          name="paiement"
          value="livraison"
          checked={mode === "livraison"}
          onChange={() => {
            onModeChange("livraison");
            setErreurs({});
          }}
        />
        <div>
          <div className={styles.radioTitle}>Paiement à la livraison</div>
          <div className={styles.radioDesc}>
            Réglez en espèces à la réception de votre colis.
          </div>
        </div>
      </label>

      <label className={`${styles.radioCard} ${mode === "carte" ? styles.radioCardActive : ""}`}>
        <input
          type="radio"
          name="paiement"
          value="carte"
          checked={mode === "carte"}
          onChange={() => onModeChange("carte")}
        />
        <div>
          <div className={styles.radioTitle}>Carte bancaire (simulation)</div>
          <div className={styles.radioDesc}>
            Numéro factice validé par l&apos;algorithme de Luhn (ex: 4992 7398 7160 0004 ou 4242 4242 4242 4242).
          </div>
        </div>
      </label>

      {mode === "carte" && (
        <div className={styles.cardBox}>
          <Input
            label="Titulaire de la carte"
            name="titulaire"
            value={carte.titulaire}
            onChange={(e) => majCarte("titulaire", e.target.value)}
            error={erreurs.titulaire}
          />
          <Input
            label="Numéro de carte"
            name="numero"
            inputMode="numeric"
            placeholder="4242 4242 4242 4242"
            value={carte.numero}
            onChange={(e) => majCarte("numero", formaterNumeroCarte(e.target.value))}
            error={erreurs.numero}
          />
          <div className={styles.row2}>
            <Input
              label="Expiration (MM/AA)"
              name="expiration"
              placeholder="12/28"
              value={carte.expiration}
              onChange={(e) => majCarte("expiration", formaterExpiration(e.target.value))}
              error={erreurs.expiration}
            />
            <Input
              label="CVV"
              name="cvv"
              inputMode="numeric"
              maxLength={3}
              placeholder="123"
              value={carte.cvv}
              onChange={(e) => majCarte("cvv", e.target.value.replace(/\D/g, "").slice(0, 3))}
              error={erreurs.cvv}
            />
          </div>
          <p className={styles.securityNote}>
            Aucune donnée bancaire n&apos;est envoyée au serveur ni enregistrée dans votre navigateur.
          </p>
        </div>
      )}

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onRetour}>
          ← Retour
        </Button>
        <Button type="submit">Continuer →</Button>
      </div>
    </form>
  );
}
