import styles from "./Spinner.module.css";

export default function Spinner({ taille = "md", label = "Chargement" }) {
  return (
    <span
      className={`${styles.spinner} ${styles[taille] ?? styles.md}`}
      role="status"
      aria-label={label}
    />
  );
}
