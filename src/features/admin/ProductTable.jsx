import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Input, Price } from "../../components/ui";
import styles from "./AdminTable.module.css";

export default function ProductTable({ produits = [], categories = [], onSupprimer }) {
  const [recherche, setRecherche] = useState("");
  const [triCle, setTriCle] = useState("id");
  const [triOrdre, setTriOrdre] = useState("desc");

  const catMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = c.nom;
    });
    return map;
  }, [categories]);

  function basculerTri(cle) {
    if (triCle === cle) {
      setTriOrdre((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setTriCle(cle);
      setTriOrdre("asc");
    }
  }

  const affiche = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    const filtres = q
      ? produits.filter(
          (p) =>
            p.titre.toLowerCase().includes(q) ||
            (catMap[p.categoryId] ?? "").toLowerCase().includes(q)
        )
      : produits;

    return [...filtres].sort((a, b) => {
      const va = a[triCle];
      const vb = b[triCle];
      let cmp = 0;
      if (typeof va === "string") cmp = va.localeCompare(vb, "fr");
      else cmp = (Number(va) || 0) - (Number(vb) || 0);
      return triOrdre === "asc" ? cmp : -cmp;
    });
  }, [produits, recherche, triCle, triOrdre, catMap]);

  const fleche = (cle) => (triCle === cle ? (triOrdre === "asc" ? "↑" : "↓") : "↕");

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Input
            name="search-admin-products"
            aria-label="Rechercher un produit"
            placeholder="Rechercher par titre ou catégorie…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <span style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)" }}>
          {affiche.length} produit(s)
        </span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => basculerTri("id")}>
                  ID {fleche("id")}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={styles.sortBtn}
                  onClick={() => basculerTri("titre")}
                >
                  Produit {fleche("titre")}
                </button>
              </th>
              <th>Catégorie</th>
              <th>
                <button
                  type="button"
                  className={styles.sortBtn}
                  onClick={() => basculerTri("prix")}
                >
                  Prix {fleche("prix")}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={styles.sortBtn}
                  onClick={() => basculerTri("stock")}
                >
                  Stock {fleche("stock")}
                </button>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {affiche.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.empty}>
                  Aucun produit trouvé.
                </td>
              </tr>
            ) : (
              affiche.map((p) => (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td>
                    <div className={styles.productCell}>
                      <img
                        src={p.images?.[0] || `https://picsum.photos/seed/shoplite-${p.id}/80/80`}
                        alt={p.titre}
                        className={styles.thumb}
                      />
                      <strong>{p.titre}</strong>
                    </div>
                  </td>
                  <td>{catMap[p.categoryId] ?? "—"}</td>
                  <td>
                    <Price centimes={p.prix} size="sm" />
                  </td>
                  <td>
                    <span className={p.stock < 5 ? styles.stockLow : undefined}>
                      {p.stock === 0 ? "0 (Rupture)" : p.stock}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionsCell}>
                      <Link to={`/admin/produits/${p.id}`}>
                        <Button variant="secondary" size="sm">
                          Modifier
                        </Button>
                      </Link>
                      <Button variant="danger" size="sm" onClick={() => onSupprimer(p)}>
                        Supprimer
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
