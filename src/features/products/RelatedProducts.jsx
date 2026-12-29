import ProductGrid from "./ProductGrid";

export default function RelatedProducts({ produits = [] }) {
  if (!produits || produits.length === 0) return null;
  return (
    <section style={{ marginTop: "var(--space-10)" }}>
      <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 700, marginBottom: "var(--space-4)" }}>
        Produits similaires
      </h2>
      <ProductGrid produits={produits} />
    </section>
  );
}
