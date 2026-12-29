import { formatPrix } from "../../utils/formatPrix";
import styles from "./Price.module.css";

export default function Price({
  centimes,
  barre = false,
  size = "md",
  neutral = false,
  className = "",
}) {
  const classes = [
    styles.price,
    styles[size] ?? styles.md,
    barre ? styles.barre : "",
    neutral ? styles.neutral : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes}>{formatPrix(centimes)}</span>;
}
