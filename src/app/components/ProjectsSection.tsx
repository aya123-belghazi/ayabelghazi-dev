import { useState } from "react";
import ProjectCard, { type Project } from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

// ── Types ──────────────────────────────────────────────────────────────────

interface ProjectsSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────
// Champs optionnels à remplir pour la fenêtre de détails :
//   context  : pourquoi ce projet existe (texte)
//   features : liste des fonctionnalités
//   images   : captures d'écran, ex. ["/projects/ayauto/1.png", "/projects/ayauto/2.png"]
//              (les fichiers vont dans le dossier public/projects/ayauto/)
//   demo     : lien de la démo en ligne

const projects: Project[] = [
  {
    title: "AyAuto",
    subtitle: "Plateforme automobile",
    description: "Site vitrine pour une concession automobile avec catalogue dynamique, filtres de recherche et formulaire de contact.",
    tags: ["WordPress", "WooCommerce", "PHP", "CSS"],
    color: "from-blue-500 to-indigo-600",
    accent: "bg-blue-500",
    icon: "🚗",
    link: "#",
    features: [
      "Catalogue de véhicules dynamique",
      "Filtres de recherche",
      "Formulaire de contact",
    ],
    images: [],
  },
  {
    title: "Dar L'Hout",
    subtitle: "Restaurant & Livraison",
    description: "Site web de restaurant avec menu interactif, système de réservation en ligne et intégration livraison.",
    tags: ["WordPress", "Elementor", "WooCommerce"],
    color: "from-emerald-500 to-teal-600",
    accent: "bg-emerald-500",
    icon: "🐟",
    link: "#",
    features: [
      "Menu interactif",
      "Réservation en ligne",
      "Intégration de la livraison",
    ],
    images: [],
  },
  {
    title: "E-School",
    subtitle: "Plateforme e-learning",
    description: "Application éducative complète avec authentification, tableau de bord étudiant, cours en ligne et suivi de progression.",
    tags: ["React", "Laravel", "MySQL", "Tailwind"],
    color: "from-violet-500 to-purple-600",
    accent: "bg-violet-500",
    icon: "📚",
    link: "#",
    features: [
      "Authentification",
      "Tableau de bord étudiant",
      "Cours en ligne",
      "Suivi de progression",
    ],
    images: [],
  },
];

// ── Projects Section ───────────────────────────────────────────────────────

export default function ProjectsSection({ dark }: ProjectsSectionProps) {
  // Projet dont on affiche les détails (null = fenêtre fermée)
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            03 — Projets
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Réalisations récentes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              dark={dark}
              // Au clic sur « Voir détails », on mémorise le projet choisi
              onOpenDetails={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Fenêtre de détails : affichée seulement quand `selected` n'est pas null */}
      <ProjectDetail
        project={selected}
        dark={dark}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}