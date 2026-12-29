import styles from "./QuantitySelector.module.css";

export default function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  onDecrementAtMin,
  disabled = false,
  label = "Quantité",
}) {
  const canDecrement = !disabled && (value > min || Boolean(onDecrementAtMin));
  const canIncrement = !disabled && value < max;

  function handleDecrement() {
    if (value <= min) {
      if (onDecrementAtMin) onDecrementAtMin();
      return;
    }
    onChange(Math.max(min, value - 1));
  }

  function handleIncrement() {
    if (value < max) {
      onChange(Math.min(max, value + 1));
    }
  }

  return (
    <div className={styles.wrapper} role="group" aria-label={label}>
      <button
        type="button"
        className={styles.btn}
        onClick={handleDecrement}
        disabled={!canDecrement}
        aria-label="Diminuer la quantité"
      >
        −
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.btn}
        onClick={handleIncrement}
        disabled={!canIncrement}
        aria-label="Augmenter la quantité"
      >
        +
      </button>
    </div>
  );
}
