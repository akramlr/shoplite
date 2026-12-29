import styles from "./Stepper.module.css";

export default function Stepper({ etapes = [], etapeCourante = 0 }) {
  return (
    <ol className={styles.stepper} aria-label="Étapes de commande">
      {etapes.map((label, index) => {
        const etat =
          index < etapeCourante ? "done" : index === etapeCourante ? "active" : "todo";
        return (
          <li
            key={label}
            className={`${styles.step} ${styles[etat] ?? ""}`}
            aria-current={index === etapeCourante ? "step" : undefined}
          >
            <span className={styles.circle}>{index < etapeCourante ? "✓" : index + 1}</span>
            <span className={styles.label}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
