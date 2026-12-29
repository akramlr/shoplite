import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>ShopLite</div>
            <p className={styles.desc}>
              Boutique solidaire de notre coopérative d&apos;artisans : maroquinerie,
              céramique, textile et cosmétiques naturels faits main.
            </p>
          </div>
          <div>
            <h3 className={styles.heading}>Boutique</h3>
            <ul className={styles.list}>
              <li>
                <Link to="/produits">Tout le catalogue</Link>
              </li>
              <li>
                <Link to="/produits?cat=1">Maroquinerie</Link>
              </li>
              <li>
                <Link to="/produits?cat=2">Céramique</Link>
              </li>
              <li>
                <Link to="/produits?cat=3">Textile</Link>
              </li>
              <li>
                <Link to="/produits?cat=4">Cosmétiques</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={styles.heading}>Informations</h3>
            <ul className={styles.list}>
              <li>
                <Link to="/panier">Mon panier</Link>
              </li>
              <li>
                <Link to="/favoris">Mes favoris</Link>
              </li>
              <li>
                <Link to="/compte">Mon compte</Link>
              </li>
              <li>
                <Link to="/dev/ui">Bibliothèque UI</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 ShopLite — Coopérative d&apos;artisans (TP React &amp; Redux Toolkit).</span>
          <span>Livraison gratuite dès 500,00 MAD · Paiement simulé.</span>
        </div>
      </div>
    </footer>
  );
}
