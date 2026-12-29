import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { retirerToast } from "./uiSlice";
import styles from "./ToastContainer.module.css";

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <div
      className={`${styles.toast} ${styles[toast.type] ?? styles.info}`}
      role={toast.type === "erreur" ? "alert" : "status"}
    >
      <span>{toast.message}</span>
      <button
        type="button"
        className={styles.close}
        onClick={() => onClose(toast.id)}
        aria-label="Fermer la notification"
      >
        ×
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className={styles.container} aria-live="polite" aria-relevant="additions">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={(id) => dispatch(retirerToast(id))}
        />
      ))}
    </div>
  );
}
