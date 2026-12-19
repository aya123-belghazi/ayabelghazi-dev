import { Github, Linkedin, Mail } from "lucide-react";
import { SITE } from "./siteInfo";
import { useCopyToClipboard } from "./useCopyToClipboard";

// ── Types ──────────────────────────────────────────────────────────────────

interface FooterProps {
  dark: boolean;
}

// ── Footer ─────────────────────────────────────────────────────────────────

export default function Footer({ dark }: FooterProps) {
  // L'année se met à jour automatiquement
  const year = new Date().getFullYear();

  // Au clic sur l'e-mail : on copie l'adresse (au cas où aucune messagerie ne s'ouvre)
  const { copied, copy } = useCopyToClipboard();

  const links = [
    { icon: <Github size={16} />, label: "GitHub", href: SITE.github, external: true },
    { icon: <Linkedin size={16} />, label: "LinkedIn", href: SITE.linkedin, external: true },
    { icon: <Mail size={16} />, label: "Email", href: `mailto:${SITE.email}`, external: false, onClick: () => copy(SITE.email) },
  ];

  return (
    <footer className={`border-t py-8 px-6 ${dark ? "border-[#2a2f42] bg-[#0f1117]" : "border-slate-100 bg-slate-50"}`}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Logo et nom */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            {SITE.initials}
          </div>
          <span className={`text-sm font-medium ${dark ? "text-slate-400" : "text-slate-600"}`}>{SITE.name}</span>
        </div>

        {/* Mentions */}
        <p
          className={`text-xs font-mono text-center ${dark ? "text-slate-600" : "text-slate-400"}`}
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          © {year} {SITE.name} — {SITE.role}, {SITE.location}
        </p>

        {/* Liens */}
        <div className="flex items-center gap-3">
          {links.map((l) => (
            <div key={l.label} className="relative">
              <a
                href={l.href}
                aria-label={l.label}
                onClick={l.onClick}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`block p-2 rounded-lg transition-colors ${dark ? "text-slate-500 hover:text-blue-400 hover:bg-[#1a1d27]" : "text-slate-400 hover:text-blue-500 hover:bg-white"}`}
              >
                {l.icon}
              </a>
              {/* Petit message « adresse copiée » au-dessus de l'icône e-mail */}
              {l.label === "Email" && copied && (
                <span
                  role="status"
                  className={`absolute -top-9 right-0 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-medium shadow-lg ${dark ? "bg-slate-200 text-slate-900" : "bg-slate-800 text-white"}`}
                >
                  Adresse copiée : {SITE.email}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}