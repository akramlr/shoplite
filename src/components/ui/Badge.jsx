import styles from "./Badge.module.css";

export default function Badge({ children, color = "neutral", className = "" }) {
  return (
    <span className={`${styles.badge} ${styles[color] ?? styles.neutral} ${className}`}>
      {children}
    </span>
  );
}
