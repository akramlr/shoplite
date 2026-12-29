import styles from "./StatCard.module.css";

export default function StatCard({ titre, valeur, icone, hint }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>{titre}</span>
        {icone && (
          <span className={styles.icon} aria-hidden="true">
            {icone}
          </span>
        )}
      </div>
      <div className={styles.value}>{valeur}</div>
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}
