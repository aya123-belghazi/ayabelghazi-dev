import { useState, useEffect } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import CertificationsSection from "./components/CertificationsSection";

export default function App() {
  const [dark, setDark] = useState(false);

  // Applique la classe "dark" sur <html> pour les variantes dark: de Tailwind
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div
      className="min-h-screen bg-background text-foreground transition-colors duration-300"
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif" }}
    >
      <Header dark={dark} toggleTheme={() => setDark((d) => !d)} />

      <HeroSection dark={dark} />
      <AboutSection dark={dark} />
      <SkillsSection dark={dark} />
      <ProjectsSection dark={dark} />
      <CertificationsSection dark={dark} />
      <ContactSection dark={dark} />

      {/* ── Footer (on le sortira dans Footer.tsx plus tard si tu veux) ── */}
      <footer className={`border-t py-8 px-6 ${dark ? "border-[#2a2f42] bg-[#0f1117]" : "border-slate-100 bg-slate-50"}`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              AB
            </div>
            <span className={`text-sm font-medium ${dark ? "text-slate-400" : "text-slate-600"}`}>Aya Belghazi</span>
          </div>

          <p className={`text-xs font-mono ${dark ? "text-slate-600" : "text-slate-400"}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            © 2024 — Développeuse Full Stack, Tanger, Maroc
          </p>

          <div className="flex items-center gap-3">
            {[
              { icon: <Github size={16} />, href: "#", label: "GitHub" },
              { icon: <Linkedin size={16} />, href: "#", label: "LinkedIn" },
              { icon: <Mail size={16} />, href: "#contact", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={`p-2 rounded-lg transition-colors ${dark ? "text-slate-500 hover:text-blue-400 hover:bg-[#1a1d27]" : "text-slate-400 hover:text-blue-500 hover:bg-white"}`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}