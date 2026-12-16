import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Check, Code2, ExternalLink } from "lucide-react";
import type { Project } from "./ProjectCard";

// ── Types ──────────────────────────────────────────────────────────────────

interface ProjectDetailProps {
  project: Project | null; 
  dark: boolean;
  onClose: () => void;     
}


export default function ProjectDetail({ project, dark, onClose }: ProjectDetailProps) {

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
};
const defaultTagColor = {
  light: "bg-slate-50 text-slate-600 border-slate-200",
  dark: "bg-[#0f1117] text-slate-400 border-[#2a2f42]",
};
  // Index de l'image affichée dans la galerie
  const [current, setCurrent] = useState(0);
  const images = project?.images ?? [];
  useEffect(() => {
    setCurrent(0);
  }, [project]);
  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (images.length > 1 && e.key === "ArrowLeft") {
        setCurrent((i) => (i - 1 + images.length) % images.length);
      }
      if (images.length > 1 && e.key === "ArrowRight") {
        setCurrent((i) => (i + 1) % images.length);
      }
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Nettoyage : on remet tout comme avant à la fermeture
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, images.length, onClose]);

  // Pas de projet sélectionné → on n'affiche rien
  if (!project) return null;

  // Classes de couleur selon le thème
  const text = dark ? "text-slate-100" : "text-slate-900";
  const muted = dark ? "text-slate-400" : "text-slate-500";
  const sectionTitle = `text-xs font-mono uppercase tracking-wider mb-3 ${dark ? "text-slate-500" : "text-slate-400"}`;

  return (

    // Fond sombre flouté : un clic dessus ferme la fenêtre
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Détails du projet ${project.title}`}
    >
      {/* Fenêtre : stopPropagation évite de la fermer quand on clique à l'intérieur */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${text} ${dark ? "bg-[#1a1d27] border-[#2a2f42]" : "bg-white border-slate-100"}`}
      >
        {/* ── En-tête avec le dégradé du projet ── */}
        <div className={`relative bg-gradient-to-br px-6 py-8 flex items-center gap-4`}>
          <span className="text-4xl">{project.icon}</span>
          <div className="text-dark ">
            <p className="text-xs font-mono opacity-80">{project.subtitle}</p>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {project.title}
            </h2>
          </div>

          {/* Bouton fermer */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* ── Galerie d'images ── */}
          <div>
            <p className={sectionTitle}>Gale  rie</p>

            {images.length > 0 ? (
              <>
                {/* Image principale */}
                <div className={`cursor-pointer relative aspect-video rounded-xl overflow-hidden border ${dark ? "border-[#2a2f42] bg-[#0f1117]" : "border-slate-200 bg-slate-50"}`}>
                  <img
                    src={images[current]}
                    alt={`${project.title} — capture ${current + 1}`}
                    className="w-5xl h-xl object-cover"
                  />

                  {/* Flèches et compteur : seulement s'il y a plusieurs images */}
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCurrent((i) => (i - 1 + images.length) % images.length)}
                        aria-label="Image précédente"
                        className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrent((i) => (i + 1) % images.length)}
                        aria-label="Image suivante"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronRight size={18} />
                      </button>
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-xs font-mono">
                        {current + 1} / {images.length}
                      </span>
                    </>
                  )}
                </div>

                {/* Miniatures : cliquer sur l'une affiche l'image correspondante */}
                {images.length > 1 && (
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setCurrent(i)}
                        aria-label={`Afficher la capture ${i + 1}`}
                        className={`cursor-pointer shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === current ? "border-blue-500 opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              // Aucune image fournie : on affiche un espace réservé
              <div className={`aspect-video rounded-xl bg-gradient-to-br flex flex-col items-center justify-center text-white`}>
                <span className="text-5xl mb-2">{project.icon}</span>
                <p className="text-sm opacity-80">Captures d'écran à venir</p>
              </div>
            )}
          </div>

          {/* ── Description ── */}
          <div>
            <p className={sectionTitle}>À propos</p>
            <p className={`text-sm leading-relaxed ${muted}`}>{project.description}</p>
          </div>

          {/* ── Contexte (affiché seulement s'il existe) ── */}
          {project.context && (
            <div>
              <p className={sectionTitle}>Contexte</p>
              <p className={`text-sm leading-relaxed ${muted}`}>{project.context}</p>
            </div>
          )}

          {/* ── Fonctionnalités ── */}
          {project.features && project.features.length > 0 && (
            <div>
              <p className={sectionTitle}>Fonctionnalités</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-2 text-sm ${muted}`}>
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Ma contribution (projets d'équipe) ── */}
          {project.contribution && project.contribution.length > 0 && (
            <div>
              <p className={sectionTitle}>Ma contribution</p>
              <ul className="space-y-2">
                {project.contribution.map((item) => (
                  <li key={item} className={`flex items-start gap-2 text-sm ${muted}`}>
                    <Check size={16} className="mt-0.5 shrink-0 text-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Technologies ── */}
          <div>
            <p className={sectionTitle}>Technologies</p>
            <div className="flex flex-wrap gap-1.5">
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
          </div>

          {/* ── Liens : code GitHub + démo (si elle existe) ── */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
            >
              <Code2 size={16} />
              Voir le code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border transition-colors ${dark ? "border-[#2a2f42] text-slate-200 hover:bg-[#0f1117]" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
              >
                <ExternalLink size={16} />
                Voir la démo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}