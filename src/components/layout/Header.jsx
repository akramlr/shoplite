import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import UserMenu from "./UserMenu";
import styles from "./Header.module.css";

export default function Header() {
  const categories = useSelector((state) => state.products.categories);
  const favCount = useSelector((state) => state.favorites.items.length);
  const [catOuvert, setCatOuvert] = useState(false);
  const [menuMobile, setMenuMobile] = useState(false);
  const catRef = useRef(null);

  useEffect(() => {
    if (!catOuvert) return;
    function onClickOutside(e) {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOuvert(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setCatOuvert(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [catOuvert]);

  const navClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={() => setMenuMobile(false)}>
          ShopLite
        </Link>

        <div className={styles.searchDesktop}>
          <SearchBar />
        </div>

        <nav className={styles.navDesktop} aria-label="Navigation principale">
          <NavLink to="/produits" className={navClass} end>
            Catalogue
          </NavLink>
          <div className={styles.catWrapper} ref={catRef}>
            <button
              type="button"
              className={styles.catTrigger}
              onClick={() => setCatOuvert((v) => !v)}
              aria-expanded={catOuvert}
              aria-haspopup="menu"
            >
              Catégories <span aria-hidden="true">▾</span>
            </button>
            {catOuvert && (
              <div className={styles.catMenu} role="menu">
                <Link
                  to="/produits"
                  className={styles.catItem}
                  role="menuitem"
                  onClick={() => setCatOuvert(false)}
                >
                  Toutes les catégories
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/produits?cat=${cat.id}`}
                    className={styles.catItem}
                    role="menuitem"
                    onClick={() => setCatOuvert(false)}
                  >
                    {cat.nom}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/favoris" className={navClass}>
            Favoris{favCount > 0 ? ` (${favCount})` : ""}
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <div className={styles.userDesktop}>
            <UserMenu />
          </div>
          <CartIcon />
          <button
            type="button"
            className={styles.burger}
            onClick={() => setMenuMobile((v) => !v)}
            aria-expanded={menuMobile}
            aria-label={menuMobile ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuMobile ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <div className={styles.mobileSearch}>
        <SearchBar onSearch={() => setMenuMobile(false)} />
      </div>

      {menuMobile && (
        <nav className={styles.mobileMenu} aria-label="Menu mobile">
          <NavLink to="/" className={navClass} end onClick={() => setMenuMobile(false)}>
            Accueil
          </NavLink>
          <NavLink to="/produits" className={navClass} onClick={() => setMenuMobile(false)}>
            Catalogue
          </NavLink>
          <NavLink to="/favoris" className={navClass} onClick={() => setMenuMobile(false)}>
            Favoris{favCount > 0 ? ` (${favCount})` : ""}
          </NavLink>
          <NavLink to="/panier" className={navClass} onClick={() => setMenuMobile(false)}>
            Panier
          </NavLink>

          <div className={styles.mobileSectionTitle}>Catégories</div>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/produits?cat=${cat.id}`}
              className={styles.navLink}
              onClick={() => setMenuMobile(false)}
            >
              {cat.nom}
            </Link>
          ))}

          <div className={styles.mobileSectionTitle}>Compte</div>
          <div style={{ padding: "0 var(--space-1)" }}>
            <UserMenu onNavigate={() => setMenuMobile(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
