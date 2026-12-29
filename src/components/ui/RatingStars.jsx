import { useId } from "react";
import styles from "./RatingStars.module.css";

function StarIcon({ fill, clipId }) {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" aria-hidden="true">
      {fill === "half" && (
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        </defs>
      )}
      <path
        d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"
        fill="var(--color-star-empty)"
      />
      {fill === "full" && (
        <path
          d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"
          fill="var(--color-star)"
        />
      )}
      {fill === "half" && (
        <path
          d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"
          fill="var(--color-star)"
          clipPath={`url(#${clipId})`}
        />
      )}
    </svg>
  );
}

export default function RatingStars({
  note = 0,
  nbAvis,
  showValue = false,
  size = "md",
}) {
  const baseId = useId();
  const clamped = Math.max(0, Math.min(5, Number(note) || 0));
  const rounded = Math.round(clamped * 2) / 2;

  const stars = [1, 2, 3, 4, 5].map((index) => {
    if (rounded >= index) return "full";
    if (rounded >= index - 0.5) return "half";
    return "empty";
  });

  const label = `Note ${clamped.toFixed(1).replace(".", ",")} sur 5${
    typeof nbAvis === "number" ? ` (${nbAvis} avis)` : ""
  }`;

  return (
    <div
      className={`${styles.wrapper} ${styles[size] ?? ""}`}
      aria-label={label}
      role="img"
    >
      <span className={styles.stars}>
        {stars.map((fill, i) => (
          <StarIcon key={i} fill={fill} clipId={`${baseId}-half-${i}`} />
        ))}
      </span>
      {showValue && (
        <span className={styles.value} aria-hidden="true">
          {clamped.toFixed(1).replace(".", ",")}
        </span>
      )}
      {typeof nbAvis === "number" && (
        <span className={styles.count} aria-hidden="true">
          ({nbAvis})
        </span>
      )}
    </div>
  );
}
