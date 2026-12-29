import { NavLink } from "react-router-dom";
import styles from "../Pages.module.css";

export default function AdminNav() {
  const linkClass = ({ isActive }) =>
    `${styles.adminNavLink} ${isActive ? styles.adminNavActive : ""}`;

  return (
    <nav className={styles.adminNav} aria-label="Navigation administration">
      <NavLink to="/admin" end className={linkClass}>
        Tableau de bord
      </NavLink>
      <NavLink to="/admin/produits" className={linkClass}>
        Produits
      </NavLink>
      <NavLink to="/admin/produits/nouveau" className={linkClass}>
        + Nouveau produit
      </NavLink>
      <NavLink to="/admin/commandes" className={linkClass}>
        Commandes
      </NavLink>
    </nav>
  );
}
