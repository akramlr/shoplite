import styles from "./Skeleton.module.css";

export default function Skeleton({ lignes = 1, forme = "text", width, height }) {
  if (forme === "card") {
    return (
      <div className={styles.card} aria-hidden="true">
        <span className={`${styles.bone} ${styles.cardImage}`} />
        <span className={`${styles.bone} ${styles.text}`} style={{ width: "80%" }} />
        <span className={`${styles.bone} ${styles.text}`} style={{ width: "50%" }} />
        <div className={styles.cardRow}>
          <span className={`${styles.bone} ${styles.text}`} style={{ width: "40%", height: 22 }} />
          <span className={`${styles.bone} ${styles.text}`} style={{ width: "35%", height: 34 }} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.stack} aria-hidden="true">
      {Array.from({ length: lignes }).map((_, idx) => (
        <span
          key={idx}
          className={`${styles.bone} ${styles[forme] ?? styles.text}`}
          style={{
            width: width ?? (forme === "text" && lignes > 1 && idx === lignes - 1 ? "65%" : undefined),
            height,
          }}
        />
      ))}
    </div>
  );
}
