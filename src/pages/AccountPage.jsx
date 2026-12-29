import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Badge, Button, Input } from "../components/ui";
import { logout, mettreAJourProfil } from "../features/auth/authSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { estEmailValide } from "../utils/validation";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function AccountPage() {
  usePageTitle("Mon compte");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const statut = useSelector((state) => state.auth.statut);
  const erreurServeur = useSelector((state) => state.auth.erreur);

  const [nom, setNom] = useState(user?.nom ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [erreurs, setErreurs] = useState({});

  async function handleSave(e) {
    e.preventDefault();
    const errs = {};
    if (!nom.trim() || nom.trim().length < 2) {
      errs.nom = "Le nom doit contenir au moins 2 caractères.";
    }
    if (!estEmailValide(email)) {
      errs.email = "Adresse email invalide.";
    }
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await dispatch(mettreAJourProfil({ id: user.id, nom, email }));
    if (mettreAJourProfil.fulfilled.match(res)) {
      dispatch(
        afficherToast({
          type: "succes",
          message: "Profil mis à jour avec succès.",
        })
      );
    }
  }

  function handleLogout() {
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    navigate("/");
  }

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Mon compte</h1>
          <p className={styles.subtitle}>
            Connecté en tant que <strong>{user?.email}</strong>{" "}
            <Badge color={user?.role === "admin" ? "primary" : "neutral"}>
              {user?.role}
            </Badge>
          </p>
        </div>
        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
          <Link to="/compte/commandes">
            <Button variant="secondary">Mes commandes</Button>
          </Link>
          {user?.role === "admin" && (
            <Link to="/admin">
              <Button variant="secondary">Espace admin</Button>
            </Link>
          )}
          <Button variant="danger" onClick={handleLogout}>
            Déconnexion
          </Button>
        </div>
      </div>

      <div className={styles.card} style={{ maxWidth: 560 }}>
        <h2 className={styles.sectionTitle} style={{ marginBottom: "var(--space-4)" }}>
          Informations personnelles
        </h2>
        <form
          onSubmit={handleSave}
          style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
          noValidate
        >
          {erreurServeur && (
            <div
              role="alert"
              style={{
                padding: "var(--space-3)",
                background: "var(--color-alert-soft)",
                border: "1px solid var(--color-alert)",
                borderRadius: "var(--radius-md)",
                color: "var(--color-alert)",
                fontSize: "var(--text-sm)",
              }}
            >
              {erreurServeur}
            </div>
          )}
          <Input
            label="Nom complet"
            name="nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            error={erreurs.nom}
          />
          <Input
            label="Adresse email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={erreurs.email}
          />
          <div>
            <Button type="submit" loading={statut === "loading"}>
              Enregistrer les modifications
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
