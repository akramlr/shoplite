export const VILLES_MAROC = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Fès",
  "Tanger",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Essaouira",
  "Safi",
  "El Jadida",
  "Mohammédia",
  "Chefchaouen",
];

export function estEmailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email ?? "").trim());
}

export function estTelephoneMarocValide(tel) {
  const propre = String(tel ?? "").replace(/[\s.-]/g, "");
  return /^0[5-7]\d{8}$/.test(propre);
}

export function estCodePostalValide(cp) {
  return /^\d{5}$/.test(String(cp ?? "").trim());
}

export function validerLuhn(numero) {
  const chiffres = String(numero ?? "").replace(/\D/g, "");
  if (chiffres.length < 13 || chiffres.length > 19) return false;
  let somme = 0;
  let doubler = false;
  for (let i = chiffres.length - 1; i >= 0; i -= 1) {
    let n = Number(chiffres[i]);
    if (doubler) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    somme += n;
    doubler = !doubler;
  }
  return somme % 10 === 0;
}

export function estExpirationFuture(expiration) {
  const match = /^(\d{2})\/(\d{2})$/.exec(String(expiration ?? "").trim());
  if (!match) return false;
  const mois = Number(match[1]);
  const annee = 2000 + Number(match[2]);
  if (mois < 1 || mois > 12) return false;
  const maintenant = new Date();
  const finMois = new Date(annee, mois, 0, 23, 59, 59);
  return finMois >= maintenant;
}

export function validerLivraison(valeurs) {
  const erreurs = {};
  if (!valeurs.nom?.trim() || valeurs.nom.trim().length < 2) {
    erreurs.nom = "Veuillez saisir votre nom complet.";
  }
  if (!valeurs.adresse?.trim() || valeurs.adresse.trim().length < 5) {
    erreurs.adresse = "Veuillez saisir une adresse complète.";
  }
  if (!valeurs.ville?.trim()) {
    erreurs.ville = "Veuillez choisir une ville.";
  }
  if (!estCodePostalValide(valeurs.codePostal)) {
    erreurs.codePostal = "Code postal invalide (5 chiffres requis).";
  }
  if (!estTelephoneMarocValide(valeurs.telephone)) {
    erreurs.telephone = "Numéro invalide (format : 06XXXXXXXX, 05 ou 07).";
  }
  return erreurs;
}

export function validerPaiement(mode, carte) {
  const erreurs = {};
  if (mode === "livraison") return erreurs;
  if (!carte.titulaire?.trim() || carte.titulaire.trim().length < 2) {
    erreurs.titulaire = "Nom du titulaire requis.";
  }
  if (!validerLuhn(carte.numero)) {
    erreurs.numero = "Numéro de carte invalide (vérification Luhn échouée).";
  }
  if (!estExpirationFuture(carte.expiration)) {
    erreurs.expiration = "Date invalide ou expirée (format MM/AA).";
  }
  if (!/^\d{3}$/.test(String(carte.cvv ?? "").trim())) {
    erreurs.cvv = "CVV invalide (3 chiffres requis).";
  }
  return erreurs;
}

export function formaterNumeroCarte(valeur) {
  return String(valeur ?? "")
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formaterExpiration(valeur) {
  const chiffres = String(valeur ?? "").replace(/\D/g, "").slice(0, 4);
  if (chiffres.length <= 2) return chiffres;
  return `${chiffres.slice(0, 2)}/${chiffres.slice(2)}`;
}
