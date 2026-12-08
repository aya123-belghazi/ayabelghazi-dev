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
    title: "ERP Gestion Pédagogique",
    subtitle: "Projet de fin d'études · ISMONTIC",
    image: "/images/projet-eschool.png",
    description:
      "Plateforme web centralisée pour digitaliser la gestion pédagogique et administrative : notes, absences, emplois du temps et demandes, avec 4 espaces selon le rôle.",
    tags: ["React", "Laravel", "MySQL", "Tailwind CSS", "REST API"],
    // color: "from-violet-500 to-purple-600",
    accent: "bg-violet-500",
    icon: "🎓",

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/ISMONTIC-ERP-Vitrine",

    // ── Contenu de la fenêtre « Voir détails » ──
    context:
      "Projet de fin d'études réalisé en équipe de trois pour l'ISMONTIC (ISTA NTIC Tanger). Les notes, absences, documents et demandes administratives étaient gérés de façon traditionnelle, ce qui faisait perdre du temps. La plateforme remplace ces démarches par un système centralisé, sécurisé et responsive, avec une API REST Laravel, une interface React, des maquettes Figma et un suivi Scrum sur Jira.",

    features: [
      "Visiteur : filières, staff, actualités, carte interactive, FAQ et chatbot",
      "Visiteur : mode clair / sombre et formulaire de contact",
      "Directeur : tableau de bord avec indicateurs clés et alertes automatiques",
      "Directeur : planification, import Excel des emplois du temps et gestion des comptes et rôles",
      "Responsable des stagiaires : suivi des absences, justificatifs et attestations avec rendez-vous",
      "Statistiques d'absences avec export PDF / Excel et alerte de dépassement de seuil",
      "Formateur : emploi du temps, appel avec liste automatique, retards et justificatifs",
      "Formateur : saisie des notes par groupe, module et type d'évaluation",
      "Stagiaire : tableau de bord avec notes, moyenne, taux de présence et prochains cours",
      "Stagiaire : emploi du temps en PDF, documents, annonces et couverture médicale",
      "Stagiaire : réclamations avec pièces jointes et demandes d'attestations",
      "Accès centralisé aux ressources d'e-learning",
    ],

    contribution: [
      "Conception de l'architecture de navigation : sitemap global et diagramme de flux",
      "Création de la charte graphique de l'ISMONTIC (logo, couleurs, typographie)",
      "Développement des pages Filières et Staff de l'espace visiteur",
      "Développement des pages Documents et E-learning de l'espace stagiaire",
      "Architecture des données mock pour développer l'interface avant l'API",
      "Back-end Laravel : API des espaces Directeur et Responsable des stagiaires",
      "Création des seeders et des squelettes de contrôleurs de l'API",
      "Tests croisés de l'espace Formateur et préparation de la démo de soutenance",
    ],

    images: [
      "/projects/erp/01-accueil.png",
      "/projects/erp/07-faq-chatbot.png",
      "/projects/erp/03-dashboard-admin.png",
      "/projects/erp/08-admin-import-emploi-du-temps.png",
      "/projects/erp/04-formateur-absences.png",
      "/projects/erp/05-stagiaire-dashboard.png",
    ],
  },
 
];

// ── Projects Section ───────────────────────────────────────────────────────

export default function ProjectsSection({ dark }: ProjectsSectionProps) {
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