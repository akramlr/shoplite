import Modal from "./Modal";
import Button from "./Button";
import styles from "./Modal.module.css";

export default function ConfirmDialog({
  ouverte,
  titre = "Confirmation",
  message = "Êtes-vous sûr ?",
  confirmerLabel = "Confirmer",
  annulerLabel = "Annuler",
  variant = "danger",
  loading = false,
  onConfirmer,
  onAnnuler,
}) {
  return (
    <Modal ouverte={ouverte} titre={titre} onFermer={onAnnuler}>
      <p style={{ marginBottom: "var(--space-5)", color: "var(--color-text-secondary)" }}>
        {message}
      </p>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onAnnuler} disabled={loading}>
          {annulerLabel}
        </Button>
        <Button variant={variant} onClick={onConfirmer} loading={loading}>
          {confirmerLabel}
        </Button>
      </div>
    </Modal>
  );
}
