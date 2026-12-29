import Button from "./Button";
import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({
  titre = "Une erreur est survenue",
  message = "Impossible de charger les données pour le moment.",
  onRetry,
}) {
  return (
    <div className={styles.box} role="alert">
      <h2 className={styles.title}>{titre}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
