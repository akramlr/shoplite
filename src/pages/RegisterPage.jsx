import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import RegisterForm from "../features/auth/RegisterForm";
import { effacerErreurAuth } from "../features/auth/authSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function RegisterPage() {
  usePageTitle("Inscription");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(effacerErreurAuth());
  }, [dispatch]);

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  function onSucces(utilisateur) {
    dispatch(
      afficherToast({
        type: "succes",
        message: `Compte créé avec succès. Bienvenue ${utilisateur.nom} !`,
      })
    );
    navigate("/", { replace: true });
  }

  return (
    <div className="container">
      <div className={styles.authCard}>
        <h1 className={styles.pageTitle}>Inscription</h1>
        <RegisterForm onSucces={onSucces} />
        <p className={styles.authSwitch}>
          Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
