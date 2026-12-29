export const API = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export async function requete(chemin, options = {}) {
  const { headers = {}, ...rest } = options;
  const res = await fetch(`${API}${chemin}`, {
    headers: { "Content-Type": "application/json", ...headers },
    ...rest,
  });
  if (!res.ok) {
    const erreur = new Error(`Erreur serveur (${res.status})`);
    erreur.status = res.status;
    throw erreur;
  }
  const donnees = res.status === 204 ? null : await res.json();
  const totalHeader = res.headers.get("X-Total-Count");
  const total = totalHeader !== null ? Number(totalHeader) : Array.isArray(donnees) ? donnees.length : 0;
  return { donnees, total };
}
