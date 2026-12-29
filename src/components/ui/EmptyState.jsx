import styles from "./EmptyState.module.css";

export default function EmptyState({ titre, message, action, icone = "○" }) {
  return (
    <div className={styles.box}>
      <div className={styles.icon} aria-hidden="true">
        {icone}
      </div>
      {titre && <h2 className={styles.title}>{titre}</h2>}
      {message && <p className={styles.message}>{message}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
