import { Select } from "../../components/ui";

const OPTIONS_TRI = [
  { value: "", label: "Pertinence" },
  { value: "prix_asc", label: "Prix croissant" },
  { value: "prix_desc", label: "Prix décroissant" },
  { value: "note_desc", label: "Meilleures notes" },
  { value: "nouveautes", label: "Nouveautés" },
];

export default function SortSelect({ value, onChange }) {
  return (
    <Select
      name="tri"
      aria-label="Trier les produits"
      options={OPTIONS_TRI}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
