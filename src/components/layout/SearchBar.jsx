import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./SearchBar.module.css";

export default function SearchBar({ onSearch }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const qUrl = params.get("q") ?? "";
  const [valeur, setValeur] = useState(qUrl);

  useEffect(() => {
    setValeur(qUrl);
  }, [qUrl]);

  function handleSubmit(e) {
    e.preventDefault();
    const terme = valeur.trim();
    const next = terme ? `/produits?q=${encodeURIComponent(terme)}` : "/produits";
    navigate(next);
    onSearch?.();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} role="search">
      <label htmlFor="header-search" className="sr-only">
        Rechercher un produit
      </label>
      <input
        id="header-search"
        type="search"
        className={styles.input}
        placeholder="Rechercher un produit…"
        value={valeur}
        onChange={(e) => setValeur(e.target.value)}
      />
      <button type="submit" className={styles.btn} aria-label="Lancer la recherche">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
