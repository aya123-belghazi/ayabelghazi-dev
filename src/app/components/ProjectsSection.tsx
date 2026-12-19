import { useState } from "react";
import ProjectCard, { type Project } from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";
import { projects } from "./projectsData";
import { sectionNumber } from "./siteInfo";

// ── Types ──────────────────────────────────────────────────────────────────

interface ProjectsSectionProps {
  dark: boolean;
}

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
            {sectionNumber("projects")} — Projets
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Réalisations récentes
          </h2>
          <p className={`mt-3 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {projects.length} projet{projects.length > 1 ? "s" : ""} réalisé{projects.length > 1 ? "s" : ""}.
          </p>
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