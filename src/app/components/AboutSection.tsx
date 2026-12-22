import { Zap, Layers, GitBranch,Users, Lightbulb, RefreshCw  } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

interface AboutSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────
// Parcours de Aya BELGHAZI : formations + projets, du plus récent au plus ancien
// const timeline = [
//   // ── Formation actuelle ──
//   {
//     year: "2024–2026",
//     role: "Technicienne Spécialisée en Développement Informatique (option Full Stack)",
//     org: "OFPPT ISTA NTIC, Tanger",
//     color: "bg-blue-500",
//   },

//   // ── Projets 2025–2026 ──
//   {
//     year: "2025–2026",
//     role: "Plateforme de gestion d'établissement",
//     org: "Notes, absences, emplois du temps · Dashboards statistiques · Dark/Light mode · Chatbot FAQ",
//     color: "bg-violet-500",
//   },
//   {
//     year: "2025–2026",
//     role: "Application web de gestion locative (SaaS)",
//     org: "React.js, Laravel, MySQL",
//     color: "bg-indigo-500",
//   },

//   // ── Projets 2023–2024 ──
//   {
//     year: "2023–2024",
//     role: "Application e-commerce",
//     org: "React.js, Redux",
//     color: "bg-emerald-500",
//   },
//   {
//     year: "2023–2024",
//     role: "Site web dynamique de génération de portfolios",
//     org: "PHP, MySQL",
//     color: "bg-amber-500",
//   },

//   // ── Parcours scolaire ──
//   {
//     year: "2023–2024",
//     role: "Baccalauréat Sciences de la Vie et de la Terre (candidate libre)",
//     org: "Baccalauréat libre",
//     color: "bg-slate-400",
//   },
//   {
//     year: "2022–2023",
//     role: "Baccalauréat Sciences Physiques",
//     org: "Lycée Abi El Abbas Sebti, Tanger",
//     color: "bg-slate-400",
//   },
// ];
const timeline = [
  // ── Formation ──
  {
    year: "2024–2026",
    role: "Technicienne Spécialisée en Développement Informatique (option Full Stack)",
    org: "OFPPT ISTA NTIC, Tanger",
    color: "bg-blue-500",
  },

  // ── Stage ──
  {
    year: "27 avril – 27 mai 2026",
    role: "Stagiaire développeuse Full Stack",
    org: "Crafters, Tanger (à distance) · React.js, Laravel, MySQL, Tailwind CSS",
    color: "bg-indigo-500",
  },

  // ── Parcours scolaire ──
  {
    year: "2023–2024",
    role: "Baccalauréat Sciences de la Vie et de la Terre",
    org: "Candidate libre",
    color: "bg-slate-400",
  },
  {
    year: "2022–2023",
    role: "Baccalauréat Sciences Physiques",
    org: "Lycée Abi El Abbas Sebti, Tanger",
    color: "bg-slate-400",
  },
];
// Cartes « Méthode de travail » : outils (Jira, Figma, Git) + qualités du CV
const methodCards = [
  {
    icon: <Zap size={22} />,
    title: "Rigueur & Autonomie",
    desc: "Organisation structurée et autonomie pour mener une fonctionnalité de la conception jusqu'à la livraison.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: <Layers size={22} />,
    title: "Jira & UI/UX",
    desc: "Suivi des tâches sur Jira, wireframing et prototypage sur Figma pour des interfaces responsives et soignées.",
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: <GitBranch size={22} />,
    title: "Git & GitHub",
    desc: "Gestion de versions propre, avec un historique clair et des dépôts organisés sur mes projets full stack.",
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },

  {
    icon: <Users size={22} />,
    title: "Travail d'équipe",
    desc: "Communication claire et collaboration avec les autres développeurs et les parties prenantes du projet.",
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    icon: <Lightbulb size={22} />,
    title: "Créativité & Innovation",
    desc: "Des idées concrètes pour des expériences utilisateur modernes, comme l'éditeur Drag & Drop de mon application SaaS.",
    color: "text-rose-500",
    bg: "bg-rose-50 dark:bg-rose-950/30",
  },
  {
    icon: <RefreshCw size={22} />,
    title: "Curiosité & Adaptabilité",
    desc: "Veille technique constante et capacité à prendre en main rapidement de nouveaux outils et technologies.",
    color: "text-cyan-500",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
  },
];

// ── About Section ──────────────────────────────────────────────────────────

export default function AboutSection({ dark }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            01 — À propos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Parcours & Expérience
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-start">

          {/* Bio text */}
         <div className="md:col-span-3 space-y-6">
  <p className={`text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
    Diplômée en{" "}
    <span className={`font-semibold ${dark ? "text-slate-100" : "text-slate-900"}`}>
      Développement Informatique (Option Full Stack) à l&apos;OFPPT ISTA NTIC de Tanger
    </span>
    , je suis à la recherche d'un stage ou d'un emploi pour mettre mes compétences au service de projets web ambitieux. 
  Je conçois et développe des applications modernes et performantes avec React.js, Redux, Tailwind CSS, Laravel, PHP, MySQL et MongoDB.
  </p>
  <p className={`text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
  J&apos;ai  réalisé plusieurs projets concrets : une plateforme de gestion  d&apos;établissement, une application SaaS de gestion locative et des solutions e-commerce.
  Je m'appuie sur des maquettes responsives conçues avec Figma et sur une organisation rigoureuse grâce à Git et Jira, pour livrer des produits fiables, maintenables et centrés sur l'utilisateur.
  </p>
  

  {/* Timeline */}
  <div className="mt-8 space-y-4">
    {timeline.map((item) => (
      <div
        key={item.role}
        className={`flex gap-4 items-start p-4 rounded-xl border ${dark ? "border-[#2a2f42] bg-[#1a1d27]" : "border-slate-100 bg-white"}`}
      >
        <div className={`mt-0.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${item.color}`} />
        <div>
          <div className="flex items-baseline gap-3">
            <p className={`font-semibold text-sm ${dark ? "text-slate-100" : "text-slate-900"}`}>{item.role}</p>
            <span
              className={`text-xs font-mono ${dark ? "text-slate-500" : "text-slate-400"}`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {item.year}
            </span>
          </div>
          <p className={`text-sm mt-0.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>{item.org}</p>
        </div>
      </div>
    ))}
  </div>
</div>

          {/* Methodology cards */}
          <div className="md:col-span-2 space-y-4">
            {methodCards.map((card) => (
              <div
                key={card.title}
                className={`p-5 rounded-xl border transition-all hover:shadow-md ${dark ? "border-[#2a2f42] bg-[#1a1d27] hover:border-blue-800/60" : "border-slate-100 bg-white hover:border-blue-200"}`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${card.bg} ${card.color}`}>
                  {card.icon}
                </div>
                <h3
                  className={`font-semibold text-sm mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className={`text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
