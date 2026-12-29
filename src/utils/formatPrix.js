const formatter = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrix(centimes) {
  const valeur = Number.isFinite(centimes) ? centimes : 0;
  return formatter.format(valeur / 100);
}

export function formatDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("fr-MA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function dirhamsVersCentimes(saisie) {
  if (typeof saisie === "number") return Math.round(saisie * 100);
  const normalise = String(saisie ?? "")
    .trim()
    .replace(/\s+/g, "")
    .replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalise)) return NaN;
  const [entier, decimales = ""] = normalise.split(".");
  return Number(entier) * 100 + Number(decimales.padEnd(2, "0"));
}

export function centimesVersDirhamsInput(centimes) {
  if (!Number.isFinite(centimes)) return "";
  return (centimes / 100).toFixed(2).replace(".", ",");
}
