import { useEffect, useState } from "react";
import { Button, Input, Select } from "../../components/ui";
import { centimesVersDirhamsInput, dirhamsVersCentimes } from "../../utils/formatPrix";
import styles from "../orders/CheckoutForms.module.css";

export default function ProductForm({ initial, categories = [], loading = false, onSubmit, onCancel }) {
  const [valeurs, setValeurs] = useState({
    titre: initial?.titre ?? "",
    categoryId: initial?.categoryId ? String(initial.categoryId) : String(categories[0]?.id ?? 1),
    prixDirhams: initial ? centimesVersDirhamsInput(initial.prix) : "",
    stock: initial ? String(initial.stock) : "0",
    description: initial?.description ?? "",
    imagesText: initial?.images?.join("\n") ?? "",
  });
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    if (!initial) return;
    setValeurs({
      titre: initial.titre ?? "",
      categoryId: String(initial.categoryId ?? 1),
      prixDirhams: centimesVersDirhamsInput(initial.prix),
      stock: String(initial.stock ?? 0),
      description: initial.description ?? "",
      imagesText: (initial.images ?? []).join("\n"),
    });
  }, [initial]);

  function maj(champ, val) {
    setValeurs((prev) => ({ ...prev, [champ]: val }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!valeurs.titre.trim()) errs.titre = "Le titre est obligatoire.";
    const centimes = dirhamsVersCentimes(valeurs.prixDirhams);
    if (!Number.isFinite(centimes) || centimes <= 0) {
      errs.prixDirhams = "Le prix doit être un montant positif (ex: 249,90).";
    }
    const stockNum = Number(valeurs.stock);
    if (!/^\d+$/.test(String(valeurs.stock).trim()) || stockNum < 0) {
      errs.stock = "Le stock doit être un entier supérieur ou égal à 0.";
    }
    if (!valeurs.categoryId) errs.categoryId = "Choisissez une catégorie.";

    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const images = valeurs.imagesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    onSubmit({
      titre: valeurs.titre.trim(),
      categoryId: Number(valeurs.categoryId),
      prix: centimes,
      stock: stockNum,
      description: valeurs.description.trim(),
      images:
        images.length > 0
          ? images
          : [`https://picsum.photos/seed/shoplite-${Date.now()}/600/600`],
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Input
        label="Titre du produit"
        name="titre"
        value={valeurs.titre}
        onChange={(e) => maj("titre", e.target.value)}
        error={erreurs.titre}
      />

      <div className={styles.row2}>
        <Select
          label="Catégorie"
          name="categoryId"
          options={categories.map((c) => ({ value: String(c.id), label: c.nom }))}
          value={valeurs.categoryId}
          onChange={(e) => maj("categoryId", e.target.value)}
          error={erreurs.categoryId}
        />
        <Input
          label="Prix (MAD)"
          name="prixDirhams"
          placeholder="249,90"
          value={valeurs.prixDirhams}
          onChange={(e) => maj("prixDirhams", e.target.value)}
          error={erreurs.prixDirhams}
          helper="Converti automatiquement en centimes avant l'envoi"
        />
      </div>

      <Input
        label="Stock disponible"
        name="stock"
        type="number"
        min="0"
        step="1"
        value={valeurs.stock}
        onChange={(e) => maj("stock", e.target.value)}
        error={erreurs.stock}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        <label htmlFor="product-description" style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
          Description
        </label>
        <textarea
          id="product-description"
          rows={4}
          value={valeurs.description}
          onChange={(e) => maj("description", e.target.value)}
          style={{
            padding: "var(--space-2) var(--space-3)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-md)",
            fontSize: "var(--text-sm)",
            resize: "vertical",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        <label htmlFor="product-images" style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
          URLs des images (une par ligne)
        </label>
        <textarea
          id="product-images"
          rows={3}
          placeholder="https://picsum.photos/seed/mon-produit/600/600"
          value={valeurs.imagesText}
          onChange={(e) => maj("imagesText", e.target.value)}
          style={{
            padding: "var(--space-2) var(--space-3)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-md)",
            fontSize: "var(--text-sm)",
            resize: "vertical",
          }}
        />
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
          Annuler
        </Button>
        <Button type="submit" loading={loading}>
          {initial ? "Enregistrer les modifications" : "Créer le produit"}
        </Button>
      </div>
    </form>
  );
}
