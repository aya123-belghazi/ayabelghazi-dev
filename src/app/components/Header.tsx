import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "./siteInfo";

// ── Types ──────────────────────────────────────────────────────────────────

interface HeaderProps {
  dark: boolean;
  toggleTheme: () => void;
}

// ── Données de navigation ──────────────────────────────────────────────────

// Les liens viennent de NAV_LINKS (siteInfo.ts) : ajouter une section là-bas met le menu à jour.
const navLinks = NAV_LINKS.map((l) => ({ label: l.label, href: `#${l.id}` }));

const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.id)];

// ── Dark Mode Toggle ───────────────────────────────────────────────────────

function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 ${dark ? "bg-blue-600" : "bg-slate-200"}`}
    >
      <span
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full shadow-md transition-transform duration-300 ${dark ? "translate-x-8 bg-white" : "translate-x-1 bg-white"}`}
      >
        {dark ? (
          <Moon size={11} className="text-blue-600" />
        ) : (
          <Sun size={11} className="text-amber-500" />
        )}
      </span>
    </button>
  );
}

// ── Header ─────────────────────────────────────────────────────────────────

export default function Header({ dark, toggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Détecte la section en cours de lecture pour surligner le lien actif.
  // On regarde quelle section a dépassé une « ligne de lecture » située sous le header :
  // cela marche aussi pour les sections très hautes (projets, certifications).
  useEffect(() => {
    const READING_LINE = 120; // en pixels depuis le haut de l'écran

    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= READING_LINE) current = id;
      }
      setActiveSection(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${dark ? "bg-[#0f1117]/90 border-b border-[#2a2f42]" : "bg-white/90 border-b border-slate-200"} backdrop-blur-md`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeSection === l.href.replace("#", "") ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle dark={dark} toggle={toggleTheme} />
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t ${dark ? "border-[#2a2f42] bg-[#0f1117]" : "border-slate-200 bg-white"} px-6 py-4 flex flex-col gap-1`}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}