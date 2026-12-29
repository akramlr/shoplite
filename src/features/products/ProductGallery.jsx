import { useEffect, useState } from "react";
import styles from "./ProductGallery.module.css";

export default function ProductGallery({ images = [], titre = "" }) {
  const [indexActif, setIndexActif] = useState(0);

  useEffect(() => {
    setIndexActif(0);
  }, [images]);

  const liste =
    images.length > 0 ? images : ["https://picsum.photos/seed/shoplite-default/600/600"];
  const courante = liste[indexActif] ?? liste[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainFrame}>
        <img src={courante} alt={titre} className={styles.mainImage} />
      </div>
      {liste.length > 1 && (
        <div className={styles.thumbs} role="group" aria-label="Miniatures du produit">
          {liste.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              className={`${styles.thumbBtn} ${idx === indexActif ? styles.thumbActive : ""}`}
              onClick={() => setIndexActif(idx)}
              aria-current={idx === indexActif ? "true" : undefined}
              aria-label={`Afficher l'image ${idx + 1} sur ${liste.length}`}
            >
              <img src={src} alt={`${titre} — vue ${idx + 1}`} className={styles.thumbImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
