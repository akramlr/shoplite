import { Skeleton } from "../../components/ui";
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({
  produits = [],
  chargement = false,
  skeletonCount = 12,
  variant = "default",
}) {
  const gridClass = variant === "catalog" ? styles.catalogGrid : styles.grid;

  if (chargement) {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Chargement des produits">
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <Skeleton key={idx} forme="card" />
        ))}
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {produits.map((produit) => (
        <ProductCard key={produit.id} produit={produit} />
      ))}
    </div>
  );
}
