import { Badge } from "../../components/ui";

const CONFIG = {
  en_attente: { label: "En attente", color: "warning" },
  expediee: { label: "Expédiée", color: "primary" },
  livree: { label: "Livrée", color: "success" },
  annulee: { label: "Annulée", color: "alertSoft" },
};

export default function OrderStatusBadge({ statut }) {
  const cfg = CONFIG[statut] ?? { label: statut, color: "neutral" };
  return <Badge color={cfg.color}>{cfg.label}</Badge>;
}
