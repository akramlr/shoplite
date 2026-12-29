import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import { effacerErreurAuth } from "../features/auth/authSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function LoginPage() {
  usePageTitle("Connexion");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const destination = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search ?? ""}`
    : "/";

  useEffect(() => {
    dispatch(effacerErreurAuth());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigate(destination, { replace: true });
    }
  }, [user, navigate, destination]);

  function onSucces(utilisateur) {
    dispatch(
      afficherToast({
        type: "succes",
        message: `Bienvenue, ${utilisateur.nom} !`,
      })
    );
    navigate(destination, { replace: true });
  }

  return (
    <div className="container">
      <div className={styles.authCard}>
        <h1 className={styles.pageTitle}>Connexion</h1>
        <LoginForm onSucces={onSucces} />
        <p className={styles.authSwitch}>
          Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
        </p>
        <div className={styles.demoHint}>
          <strong>Comptes de démonstration :</strong>
          <br />
          Client : <code>salma@exemple.ma</code> / <code>client1234</code>
          <br />
          Admin : <code>admin@shoplite.ma</code> / <code>admin1234</code>
        </div>
      </div>
    </div>
  );
}
