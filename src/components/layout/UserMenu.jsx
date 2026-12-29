import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import styles from "./UserMenu.module.css";

export default function UserMenu({ onNavigate }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ouvert) return;
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOuvert(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setOuvert(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [ouvert]);

  if (!user) {
    return (
      <Link to="/connexion" className={styles.loginLink} onClick={onNavigate}>
        Connexion
      </Link>
    );
  }

  function handleLogout() {
    setOuvert(false);
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    onNavigate?.();
    navigate("/");
  }

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOuvert((v) => !v)}
        aria-expanded={ouvert}
        aria-haspopup="menu"
      >
        <span>{user.nom}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {ouvert && (
        <div className={styles.menu} role="menu">
          <div className={styles.menuHeader}>
            <div className={styles.menuName}>{user.nom}</div>
            <div className={styles.menuEmail}>{user.email}</div>
          </div>
          <Link
            to="/compte"
            className={styles.item}
            role="menuitem"
            onClick={() => {
              setOuvert(false);
              onNavigate?.();
            }}
          >
            Mon compte
          </Link>
          <Link
            to="/compte/commandes"
            className={styles.item}
            role="menuitem"
            onClick={() => {
              setOuvert(false);
              onNavigate?.();
            }}
          >
            Mes commandes
          </Link>
          {user.role === "admin" && (
            <Link
              to="/admin"
              className={styles.item}
              role="menuitem"
              onClick={() => {
                setOuvert(false);
                onNavigate?.();
              }}
            >
              Administration
            </Link>
          )}
          <button
            type="button"
            className={`${styles.item} ${styles.logout}`}
            role="menuitem"
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        </div>
      )}
    </div>
  );
}
