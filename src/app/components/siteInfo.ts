// ─────────────────────────────────────────────────────────────────────────────
// Informations personnelles utilisées dans tout le site (footer, contact…).
// Pour modifier un lien ou une coordonnée, change-le ICI : il sera mis à jour partout.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name: "Aya Belghazi",
  initials: "AB",
  role: "Développeuse Full Stack",
  location: "Tanger, Maroc",
  email: "ayabelghazi263@gmail.com",
  phoneLabel: "+212 6 09 67 49 45",
  phoneLink: "tel:+212609674945",
  github: "https://github.com/aya123-belghazi",
  linkedin: "https://www.linkedin.com/in/aya-belghazi/",
} as const;

//────────────────────────────────────────────────────────────────────────────
// Données de navigation (Header, Footer, etc.)
export const NAV_LINKS = [
  { label: "À propos", id: "about" },
  { label: "Stack", id: "stack" },
  { label: "Projets", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
] as const;

/** Numéro d'une section d'après sa position dans NAV_LINKS (ex. "projects" → "03"). */
export function sectionNumber(id: string): string {
  const index = NAV_LINKS.findIndex((l) => l.id === id);
  return String(index + 1).padStart(2, "0");
}