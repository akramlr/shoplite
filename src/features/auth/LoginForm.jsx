import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input } from "../../components/ui";
import { estEmailValide } from "../../utils/validation";
import { login } from "./authSlice";
import styles from "./AuthForm.module.css";

export default function LoginForm({ onSucces }) {
  const dispatch = useDispatch();
  const statut = useSelector((state) => state.auth.statut);
  const erreurServeur = useSelector((state) => state.auth.erreur);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreurs, setErreurs] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!estEmailValide(email)) errs.email = "Veuillez saisir une adresse email valide.";
    if (!password) errs.password = "Veuillez saisir votre mot de passe.";
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await dispatch(login({ email, password }));
    if (login.fulfilled.match(res)) {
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
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={erreurs.email}
        placeholder="vous@exemple.ma"
      />
      <Input
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={erreurs.password}
      />
      <Button type="submit" size="lg" fullWidth loading={statut === "loading"}>
        Se connecter
      </Button>
    </form>
  );
}
