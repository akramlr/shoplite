import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input } from "../../components/ui";
import { estEmailValide } from "../../utils/validation";
import { register } from "./authSlice";
import styles from "./AuthForm.module.css";

export default function RegisterForm({ onSucces }) {
  const dispatch = useDispatch();
  const statut = useSelector((state) => state.auth.statut);
  const erreurServeur = useSelector((state) => state.auth.erreur);
  const [valeurs, setValeurs] = useState({
    nom: "",
    email: "",
    password: "",
    confirmation: "",
  });
  const [erreurs, setErreurs] = useState({});

  function maj(champ, valeur) {
    setValeurs((prev) => ({ ...prev, [champ]: valeur }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!valeurs.nom.trim() || valeurs.nom.trim().length < 2) {
      errs.nom = "Veuillez saisir votre nom complet (2 caractères min.).";
    }
    if (!estEmailValide(valeurs.email)) {
      errs.email = "Adresse email invalide.";
    }
    if (valeurs.password.length < 8) {
      errs.password = "Le mot de passe doit contenir au moins 8 caractères.";
    }
    if (valeurs.confirmation !== valeurs.password) {
      errs.confirmation = "Les mots de passe ne correspondent pas.";
    }
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await dispatch(
      register({
        nom: valeurs.nom,
        email: valeurs.email,
        password: valeurs.password,
      })
    );
    if (register.fulfilled.match(res)) {
      onSucces?.(res.payload);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {erreurServeur && (
        <div className={styles.alert} role="alert">
          {erreurServeur}
        </div>
      )}
      <Input
        label="Nom complet"
        name="nom"
        autoComplete="name"
        value={valeurs.nom}
        onChange={(e) => maj("nom", e.target.value)}
        error={erreurs.nom}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={valeurs.email}
        onChange={(e) => maj("email", e.target.value)}
        error={erreurs.email}
      />
      <Input
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="new-password"
        value={valeurs.password}
        onChange={(e) => maj("password", e.target.value)}
        error={erreurs.password}
        helper="8 caractères minimum"
      />
      <Input
        label="Confirmer le mot de passe"
        name="confirmation"
        type="password"
        autoComplete="new-password"
        value={valeurs.confirmation}
        onChange={(e) => maj("confirmation", e.target.value)}
        error={erreurs.confirmation}
      />
      <Button type="submit" size="lg" fullWidth loading={statut === "loading"}>
        Créer mon compte
      </Button>
    </form>
  );
}
