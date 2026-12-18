import { useEffect, useState } from "react";
import { Award, BadgeCheck, ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { getTechClasses } from "./techColors";

// ── Types ──────────────────────────────────────────────────────────────────

export interface Certification {
  title: string;          // nom du certificat
  issuer: string;         // organisme (ex. "Google", "OFPPT", "Coursera"…)
  date: string;           // ex. "Mars 2026"
  description: string;    // 1 à 2 phrases : ce que le certificat prouve
  image: string;          // chemin de l'image (ex. "/certifications/react-meta.png")
  skills?: string[];      // compétences validées (facultatif)
  credentialUrl?: string; // lien pour vérifier le certificat (facultatif)
}

interface CertificationsSectionProps {
  dark: boolean;
}

// ── Réglages ───────────────────────────────────────────────────────────────

const SECTION_NUMBER = "04";   // numéro affiché devant le titre (comme « 03 — Projets »)
const INITIAL_COUNT = 9;       // nombre de certificats visibles avant « Voir tout »

// ── Données ────────────────────────────────────────────────────────────────
// Les images vont dans : public/certifications/
// Pour ajouter un certificat, copie un des blocs ci-dessous et modifie ses champs.
// Les certificats sont affichés dans l'ordre : mets les plus importants en premier.

const certifications: Certification[] = [
  {
    title: "Developing Front-End Apps with React",
    issuer: "IBM · Coursera",
    date: "Juillet 2026",
    description:
      "Création d'applications web avec React : composants, gestion de l'état et hooks. Certificat délivré par IBM Skills Network.",
    image: "/certifications/react-ibm.jpg",
    skills: ["React", "Composants", "Hooks"],
    credentialUrl: "https://coursera.org/verify/T4Y892B3OOGL",
  },
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM · Coursera",
    date: "Décembre 2026",
    description:
      "Développement d'applications back-end avec Node.js et Express : serveur, routes et API. Certificat délivré par IBM Skills Network.",
    image: "/certifications/node-express-ibm.jpg",
    skills: ["Node.js", "Express", "API"],
    credentialUrl: "https://coursera.org/verify/GB9KMJ1NZP1C",
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta · Coursera",
    date: "Août 2025",
    description:
      "Maîtrise des fondamentaux de JavaScript : variables, fonctions, objets, tableaux et logique de programmation.",
    image: "/certifications/javascript-meta.jpg",
    skills: ["JavaScript"],
    credentialUrl: "https://coursera.org/verify/OK91U1O8M6T8",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta · Coursera",
    date: "Mars 2025",
    description:
      "Découverte des fondamentaux du développement front-end : HTML, CSS et JavaScript pour construire des pages web.",
    image: "/certifications/front-end-meta.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    credentialUrl: "https://coursera.org/verify/0GN7CXQ45QG5",
  },
  {
    title: "Introduction to MongoDB",
    issuer: "MongoDB Inc. · Coursera",
    date: "Décembre 2025",
    description:
      "Introduction aux bases de données NoSQL orientées documents avec MongoDB : collections, documents et requêtes.",
    image: "/certifications/mongodb-coursera.jpg",
    skills: ["MongoDB", "NoSQL"],
    credentialUrl: "https://coursera.org/verify/2E50TCAIE047",
  },
  {
    title: "Introduction to Databases",
    issuer: "Meta · Coursera",
    date: "Septembre 2025",
    description:
      "Concepts des bases de données relationnelles : tables, relations et requêtes SQL.",
    image: "/certifications/databases-meta.jpg",
    skills: ["SQL", "Bases de données"],
    credentialUrl: "https://coursera.org/verify/R315QJV7ZARI",
  },
  {
    title: "Version Control",
    issuer: "Meta · Coursera",
    date: "Septembre 2025",
    description:
      "Gestion de versions avec Git et GitHub : suivi des modifications, branches et travail collaboratif.",
    image: "/certifications/version-control-meta.jpg",
    skills: ["Git", "GitHub"],
    credentialUrl: "https://coursera.org/verify/XML845YJMUW2",
  },
  {
    title: "Maîtriser WordPress 6 pour la création de site web",
    issuer: "Cyberlibris · ScholarVox Skills · OFPPT",
    date: "Avril 2025",
    description:
      "Formation en ligne sur la création de sites web avec WordPress 6, dispensée dans le cadre de ScholarVox Skills.",
    image: "/certifications/wordpress-cyberlibris.jpg",
    skills: ["WordPress"],
  },
];

// ── Certifications Section ─────────────────────────────────────────────────

export default function CertificationsSection({ dark }: CertificationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null); // certificat agrandi (null = fermé)

  const visible = showAll ? certifications : certifications.slice(0, INITIAL_COUNT);
  const current = openIndex !== null ? certifications[openIndex] : null;

  // Fenêtre ouverte : Échap ferme, flèches changent de certificat, le scroll de la page est bloqué
  useEffect(() => {
    if (openIndex === null) return;
    const total = certifications.length;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (total > 1 && e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + total) % total));
      if (total > 1 && e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % total));
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex]);

  // Aucun certificat renseigné : la section n'est pas affichée
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* En-tête de section */}
        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {SECTION_NUMBER} — Certifications
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Formations & certifications
          </h2>
          <p className={`mt-3 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {certifications.length} certification{certifications.length > 1 ? "s" : ""} obtenue{certifications.length > 1 ? "s" : ""}.
            Cliquez sur un certificat pour l'agrandir.
          </p>
        </div>

        {/* Grille de cartes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((cert, index) => (
            <article
              key={`${cert.title}-${index}`}
              className={`group flex flex-col rounded-2xl border overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 ${dark ? "border-[#2a2f42] bg-[#1a1d27]" : "border-slate-100 bg-white"}`}
            >
              {/* Aperçu du certificat : object-contain pour qu'il reste entièrement visible */}
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Agrandir le certificat ${cert.title}`}
                className={`relative h-48 flex items-center justify-center p-3 ${dark ? "bg-[#0f1117]" : "bg-slate-50"}`}
              >
                <img
                  src={cert.image}
                  alt={`Certificat ${cert.title}`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain rounded-md shadow-md"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
                  <ZoomIn size={26} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </button>

              {/* Contenu */}
              <div className="flex flex-col flex-1 p-5">
                <p
                  className={`text-xs font-mono mb-1 flex items-center gap-1.5 ${dark ? "text-slate-500" : "text-slate-400"}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <Award size={12} />
                  {cert.issuer} · {cert.date}
                </p>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {cert.title}
                </h3>
                <p className={`text-sm leading-relaxed flex-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>
                  {cert.description}
                </p>

                {/* Compétences validées */}
                 {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-0.5 rounded-md text-xs font-mono border ${getTechClasses(skill, dark)}`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="  mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    className={`cursor-pointer inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-violet-400 hover:text-violet-300" : "text-violet-600 hover:text-violet-700"}`}
                  >
                    <ZoomIn size={14} />
                    Voir le certificat
                  </button>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`cursor-pointer inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"}`}
                    >
                      <BadgeCheck size={14} />
                      Vérifier
                      <ExternalLink size={12} className="opacity-60" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bouton « Voir tout / Voir moins » quand il y a beaucoup de certificats */}
        {certifications.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${dark ? "border-[#2a2f42] text-slate-200 hover:bg-[#1a1d27]" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
            >
              {showAll ? "Voir moins" : `Voir toutes les certifications (${certifications.length})`}
            </button>
          </div>
        )}
      </div>

      {/* ── Fenêtre d'agrandissement ── */}
      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Certificat ${current.title}`}
        >
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl">
            {/* Fermer */}
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Fermer"
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center hover:bg-slate-100 transition-colors"
            >
              <X size={18} />
            </button>

            <img
              src={current.image}
              alt={`Certificat ${current.title}`}
              className="w-full max-h-[80vh] object-contain rounded-lg bg-white shadow-2xl"
            />

            <p className="mt-3 text-center text-sm text-white/90">
              <span className="font-semibold">{current.title}</span> — {current.issuer} · {current.date}
            </p>

            {/* Flèches précédent / suivant */}
            {certifications.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setOpenIndex((openIndex! - 1 + certifications.length) % certifications.length)}
                  aria-label="Certificat précédent"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenIndex((openIndex! + 1) % certifications.length)}
                  aria-label="Certificat suivant"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}