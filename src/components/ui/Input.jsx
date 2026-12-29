import { useId } from "react";
import styles from "./Input.module.css";

export default function Input({
  label,
  name,
  value,
  onChange,
  error,
  helper,
  type = "text",
  id,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const inputId = id ?? name ?? autoId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const describedBy = [error ? errorId : null, helper ? helperId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy || undefined}
        className={`${styles.control} ${error ? styles.controlError : ""}`}
        {...rest}
      />
      {error ? (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      ) : (
        helper && (
          <span id={helperId} className={styles.helper}>
            {helper}
          </span>
        )
      )}
    </div>
  );
}
