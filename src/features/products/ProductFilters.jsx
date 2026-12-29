import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Button, Input } from "../../components/ui";
import styles from "./ProductFilters.module.css";

export default function ProductFilters({ onCloseMobile }) {
  const categories = useSelector((state) => state.products.categories);
  const [params, setParams] = useSearchParams();

  const catActive = params.get("cat") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") === "1";

  function majParam(cle, valeur) {
    const next = new URLSearchParams(params);
    if (valeur === "" || valeur === false || valeur === null) {
      next.delete(cle);
    } else {
      next.set(cle, String(valeur));
    }
    next.set("page", "1");
    setParams(next);
  }

  function reinitialiser() {
    const next = new URLSearchParams();
    const q = params.get("q");
    if (q) next.set("q", q);
    setParams(next);
    onCloseMobile?.();
  }

  return (
    <aside className={styles.panel} aria-label="Filtres du catalogue">
      <h2 className={styles.heading}>Filtres</h2>

      <fieldset className={styles.group} style={{ border: 0, margin: 0, padding: 0 }}>
        <legend className={styles.groupTitle}>Catégorie</legend>
        <label className={styles.option}>
          <input
            type="radio"
            name="cat"
            checked={catActive === ""}
            onChange={() => majParam("cat", "")}
          />
          <span>Toutes les catégories</span>
        </label>
        {categories.map((cat) => (
          <label key={cat.id} className={styles.option}>
            <input
              type="radio"
              name="cat"
              checked={catActive === String(cat.id)}
              onChange={() => majParam("cat", cat.id)}
            />
            <span>{cat.nom}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.group}>
        <span className={styles.groupTitle}>Prix (MAD)</span>
        <div className={styles.priceRow}>
          <Input
            label="Min"
            name="prixMin"
            type="number"
            min="0"
            placeholder="0"
            value={prixMin}
            onChange={(e) => majParam("prixMin", e.target.value)}
          />
          <Input
            label="Max"
            name="prixMax"
            type="number"
            min="0"
            placeholder="1500"
            value={prixMax}
            onChange={(e) => majParam("prixMax", e.target.value)}
          />
        </div>
      </div>

      <fieldset className={styles.group} style={{ border: 0, margin: 0, padding: 0 }}>
        <legend className={styles.groupTitle}>Note minimale</legend>
        {[
          { label: "Toutes les notes", val: "" },
          { label: "★★★★☆ et + (4,0+)", val: "4" },
          { label: "★★★★½ et + (4,5+)", val: "4.5" },
          { label: "★★★☆☆ et + (3,0+)", val: "3" },
        ].map((opt) => (
          <label key={opt.val || "all"} className={styles.option}>
            <input
              type="radio"
              name="noteMin"
              checked={noteMin === opt.val}
              onChange={() => majParam("noteMin", opt.val)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.group}>
        <label className={styles.option}>
          <input
            type="checkbox"
            checked={enStock}
            onChange={(e) => majParam("enStock", e.target.checked ? "1" : "")}
          />
          <span>En stock uniquement</span>
        </label>
      </div>

      <Button variant="secondary" fullWidth onClick={reinitialiser}>
        Réinitialiser
      </Button>
    </aside>
  );
}
