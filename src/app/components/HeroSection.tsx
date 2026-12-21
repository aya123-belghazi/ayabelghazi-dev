import { Eye, Code2, ChevronDown, Monitor } from "lucide-react";
import { projects } from "./projectsData";
import { certifications } from "./certificationsData";

// ── Types ──────────────────────────────────────────────────────────────────

interface HeroSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────

// Lien du CV : mets le fichier PDF dans le dossier public/ puis écris son chemin ici
// (ex. "/public/CV-Aya-BELGHAZI.pdf"). Tant que cette valeur est vide, le bouton n'est pas affiché. Le clic ouvre le CV dans un nouvel onglet.
const CV_URL = "/public/CV-Aya-BELGHAZI.pdf";

// Compte les technologies différentes utilisées dans les projets (CSS3 = CSS, HTML5 = HTML…)
const TECH_ALIASES: Record<string, string> = { css3: "css", html5: "html", reactjs: "react" };
const technologiesCount = new Set(
  projects.flatMap((p) =>
    p.tags.map((t) => {
      const key = t.toLowerCase().replace(/[\s.\-_]/g, "");
      return TECH_ALIASES[key] ?? key;
    })
  )
).size;

// Les chiffres se mettent à jour tout seuls quand tu ajoutes un projet ou une certification
const stats = [
  { label: "Projets réalisés", value: String(projects.length) },
  { label: "Certifications", value: String(certifications.length) },
  { label: "Technologies", value: String(technologiesCount) },
];

// ── Abstract Tech Illustration ─────────────────────────────────────────────

function TechIllustration({ dark }: { dark: boolean }) {
  return (
    <div className="relative w-full max-w-sm mx-auto select-none" aria-hidden="true">
      {/* Outer ring */}
      <div className={`absolute inset-0 rounded-full border-2 ${dark ? "border-blue-800/40" : "border-blue-200/60"} animate-[spin_20s_linear_infinite]`} />
      <div className={`absolute inset-4 rounded-full border ${dark ? "border-indigo-700/30" : "border-indigo-200/40"} animate-[spin_15s_linear_infinite_reverse]`} />

      {/* Center card */}
      <div className={`relative mx-auto w-64 h-64 rounded-3xl ${dark ? "bg-[#1a1d27] border border-[#2a2f42]" : "bg-white border border-blue-100"} shadow-2xl flex items-center justify-center overflow-hidden`}>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${dark ? "#60a5fa" : "#2563eb"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "#60a5fa" : "#2563eb"} 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        {/* Floating badges */}
        <div className={`absolute top-4 left-4 px-2 py-1 rounded-md font-mono text-xs ${dark ? "bg-blue-900/60 text-blue-300 border border-blue-700/40" : "bg-blue-50 text-blue-600 border border-blue-200"}`}>
        React 
        </div>
        <div className={`absolute bottom-6 right-4 px-2 py-1 rounded-md font-mono text-xs ${dark ? "bg-red-900/40 text-red-300 border border-red-700/40" : "bg-red-50 text-red-500 border border-red-200"}`}>
          Laravel
        </div>
        <div className={`absolute top-8 right-5 w-2 h-2 rounded-full ${dark ? "bg-blue-400" : "bg-blue-500"} animate-pulse`} />
        <div className={`absolute bottom-10 left-5 w-1.5 h-1.5 rounded-full ${dark ? "bg-violet-400" : "bg-violet-500"} animate-pulse`} />

        {/* Central logo */}
        <div className="z-10 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-3xl mb-2 bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
            <Code2 size={32} className="text-white" />
          </div>
          <p className={`font-mono text-xs ${dark ? "text-blue-300" : "text-blue-600"}`}>full-stack dev</p>
        </div>
      </div>
      {/* Orbiting dots */}
      <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${dark ? "bg-blue-500" : "bg-blue-400"} shadow-lg shadow-blue-400/50`} />
      </div>
      <div className="absolute inset-0 animate-[spin_12s_linear_infinite_reverse]">
        <div className={`absolute bottom-0 right-1/4 w-2 h-2 rounded-full ${dark ? "bg-violet-500" : "bg-violet-400"} shadow-lg shadow-violet-400/50`} />
      </div>
    </div>
  );
}

// ── Hero Section ───────────────────────────────────────────────────────────

export default function HeroSection({ dark }: HeroSectionProps) {
  return (
    <section id="hero" className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left: text */}
        <div>
          {/* Status badge */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8 border ${dark ? "bg-blue-950/40 border-blue-800/60 text-blue-300" : "bg-blue-50 border-blue-200 text-blue-700"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Disponible pour stage / emploi
          </div>

          <h1
            className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Développeuse
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Full Stack
            </span>
          </h1>
   <p className={`text-lg leading-relaxed mb-8 max-w-md ${dark ? "text-slate-400" : "text-slate-600"}`}>
    Passionnée par la création d'expériences web modernes et performantes.
    Je transforme vos idées en applications élégantes et fonctionnelles  {" "}
            <span className={`font-semibold ${dark ? "text-slate-200" : "text-slate-800"}`}>de la conception au déploiement.</span>
          </p>


          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
            >
              <Monitor size={16} />
              Voir les Projets
            </a>
            {CV_URL && (
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                download
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${dark ? "border-[#2a2f42] text-slate-200 hover:bg-[#1a1d27]" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
              >
                <Eye size={16} />
                Voir mon CV
              </a>
            )}
          </div>

          {/* Stats row */}
          <div className={`mt-12 pt-8 border-t flex gap-8 ${dark ? "border-[#2a2f42]" : "border-slate-100"}`}>
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {s.value}
                </p>
                <p className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Right: illustration */}
        <div className="flex justify-center">
          <TechIllustration dark={dark} />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="flex justify-center mt-16">
        <a
          href="#about"
          className={`flex flex-col items-center gap-1 text-xs ${dark ? "text-slate-600" : "text-slate-400"} hover:text-blue-500 transition-colors`}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}