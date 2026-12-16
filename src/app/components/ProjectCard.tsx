import { Code2, ExternalLink, Images } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  image: string; // chemin de l'image de couverture (ex. "/projects/saas/cover.png")
  subtitle: string;
  description: string;
  tags: string[];
  // color: string;
  accent: string;
  icon: string;
  link: string; // lien GitHub du projet
 //utilisés par la fenêtre de détails ──
  context?: string;     // pourquoi ce projet existe
  features?: string[];  // liste des fonctionnalités
  contribution?: string[]; // ta part du travail (projets réalisés en équipe)
  images?: string[];    // chemins des captures d'écran (ex. "/projects/saas/1.png")
  demo?: string;        // lien de la démo en ligne (si elle existe)
}

interface ProjectCardProps {
  project: Project;
  dark: boolean;
  onOpenDetails?: (project: Project) => void;
}

// ── Project Card ───────────────────────────────────────────────────────────

export default function ProjectCard({ project, dark, onOpenDetails }: ProjectCardProps) {
  const tagColors: Record<string, { light: string; dark: string }> = {
  React: {
    light: "bg-sky-50 text-sky-700 border-sky-200",
    dark: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  },
  Laravel: {
    light: "bg-rose-50 text-rose-700 border-rose-200",
    dark: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  MySQL: {
    light: "bg-amber-50 text-amber-700 border-amber-200",
    dark: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  "Tailwind CSS": {
    light: "bg-cyan-50 text-cyan-700 border-cyan-200",
    dark: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  },
  "REST API": {
    light: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dark: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  Redux: {
    light: "bg-violet-50 text-violet-700 border-violet-200",
    dark: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
  CSS3: {
    light: "bg-blue-50 text-blue-700 border-blue-200",
    dark: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  TypeScript: { 
    light: "bg-blue-50 text-blue-700 border-blue-200",
    dark: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  Python: {
    light: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dark: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  },
  MongoDB: {
    light: "bg-green-50 text-green-700 border-green-200",
    dark: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  HTML: {
    light: "bg-orange-50 text-orange-700 border-orange-200",
    dark: "bg-orange-500/10 text-orange-400 border-orange-500/20",  
  },
  PHP: {
    light: "bg-purple-50 text-purple-700 border-purple-200",
    dark: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  WordPress: {
    light: "bg-blue-50 text-blue-700 border-blue-200",
    dark: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  Elementor: {
    light: "bg-pink-50 text-pink-700 border-pink-200",
    dark: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  },
  "WPForms": {
    light: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dark: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  },
  "Yoast SEO": {
    light: "bg-green-50 text-green-700 border-green-200",
    dark: "bg-green-500/10 text-green-400 border-green-500/20",
  },  
  };


const defaultTagColor = {
  light: "bg-slate-50 text-slate-600 border-slate-200",
  dark: "bg-[#0f1117] text-slate-400 border-[#2a2f42]",
};
  return (
    <div
      className={`group flex flex-col rounded-2xl border overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 ${dark ? "border-[#2a2f42] bg-[#1a1d27]" : "border-slate-100 bg-white"}`}>
    {/* Capture d'écran du projet */}
    <div className="flex-1 overflow-hidden bg-slate-900">
      {project.image ? (
        <img
          src={project.image}
          alt={`Aperçu de ${project.title}`}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-2xl">{project.icon}</span>
        </div>
      )}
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
  {project.tags.map((tag) => {
    const style = tagColors[tag] ?? defaultTagColor;
    return (
      <span
        key={tag}
        className={`px-2 py-0.5 rounded-md text-xs font-mono border ${dark ? style.dark : style.light}`}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {tag}
      </span>
    );
  })}
</div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          {/* Lien vers le code GitHub */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"}`}
          >
            <Code2 size={14} />
            Voir sur GitHub
            <ExternalLink size={12} className="opacity-60" />
          </a>

          {onOpenDetails && (
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className={` cursor-pointer inline-flex items-center gap-2 text-sm font-semibold transition-colors ${dark ? "text-violet-400 hover:text-violet-300" : "text-violet-600 hover:text-violet-700"}`}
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