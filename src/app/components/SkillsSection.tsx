// ── Types ──────────────────────────────────────────────────────────────────

interface SkillsSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────

// const techStack = [
//   { name: "React", icon: "⚛", color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-950/40", border: "border-cyan-200 dark:border-cyan-800" },
//   { name: "Redux", icon: "⬡", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950/40", border: "border-purple-200 dark:border-purple-800" },
//   { name: "Tailwind", icon: "◈", color: "text-teal-500", bg: "bg-teal-50 dark:bg-teal-950/40", border: "border-teal-200 dark:border-teal-800" },
//   { name: "Node.js", icon: "⬡", color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/40", border: "border-green-200 dark:border-green-800" },
//   { name: "Laravel", icon: "◉", color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/40", border: "border-red-200 dark:border-red-800" },
//   { name: "WordPress", icon: "◎", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200 dark:border-blue-800" },
//   { name: "WooCommerce", icon: "⬢", color: "text-violet-500", bg: "bg-violet-50 dark:bg-violet-950/40", border: "border-violet-200 dark:border-violet-800" },
// ];

// Technologies de ton CV : Front-end, Back-end, Bases de données, CMS, Outils, Design
const techStack = [
  // ── Front-end ──
  { name: "React", icon: "⚛", color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-950/40", border: "border-cyan-200 dark:border-cyan-800" },
  { name: "Redux", icon: "⬡", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950/40", border: "border-purple-200 dark:border-purple-800" },
  { name: "JavaScript", icon: "◆", color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-950/40", border: "border-yellow-200 dark:border-yellow-800" },
  { name: "HTML5", icon: "◧", color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950/40", border: "border-orange-200 dark:border-orange-800" },
  { name: "CSS3", icon: "◨", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200 dark:border-blue-800" },
  { name: "Tailwind", icon: "◈", color: "text-teal-500", bg: "bg-teal-50 dark:bg-teal-950/40", border: "border-teal-200 dark:border-teal-800" },

  // ── Back-end ──
  { name: "PHP", icon: "◐", color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-950/40", border: "border-indigo-200 dark:border-indigo-800" },
  { name: "Laravel", icon: "◉", color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/40", border: "border-red-200 dark:border-red-800" },
  { name: "Python", icon: "◑", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/40", border: "border-emerald-200 dark:border-emerald-800" },

  // ── Bases de données ──
  { name: "MySQL", icon: "▣", color: "text-sky-500", bg: "bg-sky-50 dark:bg-sky-950/40", border: "border-sky-200 dark:border-sky-800" },
  { name: "MongoDB", icon: "◍", color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/40", border: "border-green-200 dark:border-green-800" },

  // ── CMS ──
  { name: "WordPress", icon: "◎", color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200 dark:border-blue-800" },

  // ── Outils & Design ──
  { name: "Git", icon: "⑂", color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-950/40", border: "border-rose-200 dark:border-rose-800" },
  { name: "GitHub", icon: "◭", color: "text-slate-500", bg: "bg-slate-100 dark:bg-slate-800/40", border: "border-slate-300 dark:border-slate-700" },
  { name: "Jira", icon: "◇", color: "text-violet-500", bg: "bg-violet-50 dark:bg-violet-950/40", border: "border-violet-200 dark:border-violet-800" },
  { name: "Figma", icon: "✦", color: "text-pink-500", bg: "bg-pink-50 dark:bg-pink-950/40", border: "border-pink-200 dark:border-pink-800" },
];
// const tools = ["Git & GitHub", "VS Code", "Figma", "Jira", "MySQL", "MongoDB"];
// ── Skills Section ─────────────────────────────────────────────────────────

export default function SkillsSection({ dark }: SkillsSectionProps) {
  return (
    <section id="stack" className={`py-24 px-6 ${dark ? "bg-[#1a1d27]" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            02 — Stack technique
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Technologies maîtrisées
          </h2>
        </div>

        {/* Main stack */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-lg cursor-default ${tech.bg} ${dark ? `border-opacity-50 ${tech.border}` : tech.border}`}
            >
              <span className={`text-3xl ${tech.color}`}>{tech.icon}</span>
              <span
                className={`text-xs font-semibold tracking-wide ${dark ? "text-slate-200" : "text-slate-700"}`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Secondary tools */}
        {/* <div className="mt-10 flex flex-wrap gap-2">
          <p
            className={`w-full text-xs uppercase tracking-widest mb-2 font-mono ${dark ? "text-slate-600" : "text-slate-400"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Outils & Environnement
          </p>
          {tools.map((tool) => (
            <span
              key={tool}
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border ${dark ? "bg-[#0f1117] border-[#2a2f42] text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"}`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {tool}
            </span>
          ))}
        </div> */}
      </div>
    </section>
  );
}