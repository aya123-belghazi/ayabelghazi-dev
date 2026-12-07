import { Code2, ExternalLink, Images } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  color: string;
  accent: string;
  icon: string;
  link: string; // lien GitHub du projet

  // ── Nouveaux champs (optionnels) utilisés par la fenêtre de détails ──
  context?: string;     // pourquoi ce projet existe
  features?: string[];  // liste des fonctionnalités
  images?: string[];    // chemins des captures d'écran (ex. "/projects/saas/1.png")
  demo?: string;        // lien de la démo en ligne (si elle existe)
}

interface ProjectCardProps {
  project: Project;
  dark: boolean;
  // Fonction appelée quand on clique sur « Voir détails » (fournie par le parent)
  onOpenDetails?: (project: Project) => void;
}

// ── Project Card ───────────────────────────────────────────────────────────

export default function ProjectCard({ project, dark, onOpenDetails }: ProjectCardProps) {
  return (
    <div
      className={`group flex flex-col rounded-2xl border overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 ${dark ? "border-[#2a2f42] bg-[#1a1d27]" : "border-slate-100 bg-white"}`}
    >
      {/* Mockup area */}
      <div className={`relative h-44 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
        {/* Screen mockup */}
        <div className={`relative w-36 h-24 rounded-lg ${dark ? "bg-[#0f1117]/80" : "bg-white/20"} border border-white/20 backdrop-blur-sm shadow-xl`}>
          {/* Browser chrome */}
          <div className={`h-5 rounded-t-lg flex items-center gap-1 px-2 ${dark ? "bg-[#1a1d27]/90" : "bg-white/30"}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="p-2 text-center mt-2">
            <span className="text-2xl">{project.icon}</span>
          </div>
        </div>
        {/* Decorative dots */}
        <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/10" />
        <div className="absolute bottom-2 left-4 w-8 h-8 rounded-full bg-white/10" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <p
          className={`text-xs font-mono mb-1 ${dark ? "text-slate-500" : "text-slate-400"}`}
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {project.subtitle}
        </p>
        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {project.title}
        </h3>
        <p className={`text-sm leading-relaxed flex-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-0.5 rounded-md text-xs font-mono ${dark ? "bg-[#0f1117] text-slate-400 border border-[#2a2f42]" : "bg-slate-50 text-slate-600 border border-slate-200"}`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA : deux actions côte à côte (flex-wrap = passe à la ligne sur petit écran) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          {/* Lien vers le code GitHub */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"}`}
          >
            <Code2 size={14} />
            Voir le code
            <ExternalLink size={12} className="opacity-60" />
          </a>

          {/* Bouton qui ouvre la fenêtre de détails (affiché seulement si le parent a fourni la fonction) */}
          {onOpenDetails && (
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className={`inline-flex items-end gap-2 text-sm font-semibold transition-colors ${dark ? "text-violet-400 hover:text-violet-300" : "text-violet-600 hover:text-violet-700"}`}
            >
              <Images size={14} />
              Voir détails
            </button>
          )}
        </div>
      </div>
    </div>
  );
}