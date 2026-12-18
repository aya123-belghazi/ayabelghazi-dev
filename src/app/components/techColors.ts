// ─────────────────────────────────────────────────────────────────────────────
// Couleurs des technologies (React, Laravel, MySQL…)
// Utilisation : <span className={`... border ${getTechClasses("React", dark)}`}>React</span>
//
// Pour ajouter une technologie :
//   1. ajoute une ligne dans TECH_TONE (nom en minuscules, sans espaces ni points)
//   2. choisis une couleur déjà définie dans TONES (ou ajoute-en une nouvelle)
// ─────────────────────────────────────────────────────────────────────────────

type TechTone = { light: string; dark: string };

// Les classes Tailwind sont écrites en entier : Tailwind ne détecte pas les classes construites dynamiquement.
type ToneName =
  | "cyan" | "purple" | "yellow" | "orange" | "blue" | "teal" | "indigo" | "red"
  | "emerald" | "sky" | "green" | "rose" | "slate" | "violet" | "pink" | "amber";

const TONES: Record<ToneName, TechTone> = {
  cyan:    { light: "bg-cyan-50 text-cyan-700 border-cyan-200",       dark: "bg-cyan-950/40 text-cyan-300 border-cyan-800" },
  purple:  { light: "bg-purple-50 text-purple-700 border-purple-200", dark: "bg-purple-950/40 text-purple-300 border-purple-800" },
  yellow:  { light: "bg-yellow-50 text-yellow-700 border-yellow-200", dark: "bg-yellow-950/40 text-yellow-300 border-yellow-800" },
  orange:  { light: "bg-orange-50 text-orange-700 border-orange-200", dark: "bg-orange-950/40 text-orange-300 border-orange-800" },
  blue:    { light: "bg-blue-50 text-blue-700 border-blue-200",       dark: "bg-blue-950/40 text-blue-300 border-blue-800" },
  teal:    { light: "bg-teal-50 text-teal-700 border-teal-200",       dark: "bg-teal-950/40 text-teal-300 border-teal-800" },
  indigo:  { light: "bg-indigo-50 text-indigo-700 border-indigo-200", dark: "bg-indigo-950/40 text-indigo-300 border-indigo-800" },
  red:     { light: "bg-red-50 text-red-700 border-red-200",          dark: "bg-red-950/40 text-red-300 border-red-800" },
  emerald: { light: "bg-emerald-50 text-emerald-700 border-emerald-200", dark: "bg-emerald-950/40 text-emerald-300 border-emerald-800" },
  sky:     { light: "bg-sky-50 text-sky-700 border-sky-200",          dark: "bg-sky-950/40 text-sky-300 border-sky-800" },
  green:   { light: "bg-green-50 text-green-700 border-green-200",    dark: "bg-green-950/40 text-green-300 border-green-800" },
  rose:    { light: "bg-rose-50 text-rose-700 border-rose-200",       dark: "bg-rose-950/40 text-rose-300 border-rose-800" },
  slate:   { light: "bg-slate-100 text-slate-700 border-slate-300",   dark: "bg-slate-800/40 text-slate-300 border-slate-700" },
  violet:  { light: "bg-violet-50 text-violet-700 border-violet-200", dark: "bg-violet-950/40 text-violet-300 border-violet-800" },
  pink:    { light: "bg-pink-50 text-pink-700 border-pink-200",       dark: "bg-pink-950/40 text-pink-300 border-pink-800" },
  amber:   { light: "bg-amber-50 text-amber-700 border-amber-200",    dark: "bg-amber-950/40 text-amber-300 border-amber-800" },
};

// Technologie → couleur. Les noms sont en minuscules, sans espaces, points ni tirets
// (« Tailwind CSS » devient « tailwindcss », « Node.js » devient « nodejs »).
const TECH_TONE: Record<string, ToneName> = {
  // Front-end
  react: "cyan", reactjs: "cyan",
  redux: "purple",
  typescript: "blue", ts: "blue",
  javascript: "yellow", js: "yellow",
  html: "orange", html5: "orange",
  css: "blue", css3: "blue",
  tailwind: "teal", tailwindcss: "teal",
  shadcnui: "slate",
  // Back-end
  php: "indigo",
  laravel: "red", sanctum: "red",
  python: "emerald",
  nodejs: "green", node: "green",
  express: "slate", expressjs: "slate",
  restapi: "emerald", api: "emerald",
  jwt: "pink",
  // Bases de données
  mysql: "sky", sql: "sky",
  mongodb: "green", nosql: "green",
  "Bases de données": "slate",
  // CMS et plugins
  wordpress: "blue",
  elementor: "pink",
  woocommerce: "violet",
  wpforms: "orange",
  yoastseo: "violet",
  // Outils
  git: "rose",
  github: "slate",
  jira: "violet",
  figma: "pink",
  trello: "sky",
};

// Style neutre pour les technologies non listées
const NEUTRAL: TechTone = {
  light: "bg-slate-50 text-slate-600 border-slate-200",
  dark: "bg-[#0f1117] text-slate-400 border-[#2a2f42]",
};

/** Renvoie les classes Tailwind (fond, texte, bordure) de la technologie, selon le thème. */
export function getTechClasses(tech: string, dark: boolean): string {
  const key = tech.toLowerCase().replace(/[\s.\-_+#]/g, "");
  const tone = TECH_TONE[key];
  const style = tone ? TONES[tone] : NEUTRAL;
  return dark ? style.dark : style.light;
}