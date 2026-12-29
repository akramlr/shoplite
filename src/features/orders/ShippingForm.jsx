import { useState } from "react";
import { Button, Input, Select } from "../../components/ui";
import { VILLES_MAROC, validerLivraison } from "../../utils/validation";
import styles from "./CheckoutForms.module.css";

const OPTIONS_VILLES = VILLES_MAROC.map((v) => ({ value: v, label: v }));

export default function ShippingForm({ valeurs, onChange, onSuivant, onRetour }) {
  const [erreurs, setErreurs] = useState({});

  function maj(champ, valeur) {
    onChange({ ...valeurs, [champ]: valeur });
    if (erreurs[champ]) {
      setErreurs((prev) => ({ ...prev, [champ]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validerLivraison(valeurs);
    setErreurs(errs);
    if (Object.keys(errs).length === 0) {
      onSuivant();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Adresse de livraison</h2>
      <Input
        label="Nom complet"
        name="nom"
        autoComplete="name"
        value={valeurs.nom}
        onChange={(e) => maj("nom", e.target.value)}
        error={erreurs.nom}
      />
      <Input
        label="Adresse"
        name="adresse"
        autoComplete="street-address"
        value={valeurs.adresse}
        onChange={(e) => maj("adresse", e.target.value)}
        error={erreurs.adresse}
        placeholder="Numéro, rue, quartier…"
      />
      <div className={styles.row2}>
        <Select
          label="Ville"
          name="ville"
          placeholder="Choisir une ville"
          options={OPTIONS_VILLES}
          value={valeurs.ville}
          onChange={(e) => maj("ville", e.target.value)}
          error={erreurs.ville}
        />
        <Input
          label="Code postal"
          name="codePostal"
          inputMode="numeric"
          maxLength={5}
          placeholder="10000"
          value={valeurs.codePostal}
          onChange={(e) => maj("codePostal", e.target.value.replace(/\D/g, "").slice(0, 5))}
          error={erreurs.codePostal}
        />
      </div>
      <Input
        label="Téléphone"
        name="telephone"
        type="tel"
        placeholder="06XXXXXXXX"
        value={valeurs.telephone}
        onChange={(e) => maj("telephone", e.target.value)}
        error={erreurs.telephone}
        helper="Format marocain : 05, 06 ou 07 suivi de 8 chiffres"
      />
      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onRetour}>
          Retour au panier
        </Button>
        <Button type="submit">Continuer →</Button>
      </div>
    </form>
  );
}
