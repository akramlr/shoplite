import { useId } from "react";
import styles from "./Input.module.css";

export default function Select({
  label,
  name,
  options = [],
  value,
  onChange,
  error,
  placeholder,
  id,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const selectId = id ?? name ?? autoId;
  const errorId = `${selectId}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label className={styles.label} htmlFor={selectId}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.control} ${error ? styles.controlError : ""}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
