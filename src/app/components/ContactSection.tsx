import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

interface ContactSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────

const socialLinks = [
  { icon: <Github size={18} />, label: "GitHub", href: "#" },
  { icon: <Linkedin size={18} />, label: "LinkedIn", href: "#" },
];

// ── Contact Section ────────────────────────────────────────────────────────

export default function ContactSection({ dark }: ContactSectionProps) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3500);
    setFormState({ name: "", email: "", message: "" });
  };

  // Classes communes aux champs du formulaire
  const fieldClass = `w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${dark ? "bg-[#0f1117] border-[#2a2f42] text-slate-200 placeholder-slate-600 focus:border-blue-600" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-400"} focus:ring-2 focus:ring-blue-500/20`;

  const labelClass = `block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`;

  return (
    <section id="contact" className={`py-24 px-6 ${dark ? "bg-[#1a1d27]" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            04 — Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Travaillons ensemble
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left: info */}
          <div>
            <p className={`text-base leading-relaxed mb-8 ${dark ? "text-slate-400" : "text-slate-600"}`}>
              Je suis actuellement à la recherche d'opportunités de stage ou d'alternance. N'hésitez pas à me contacter pour discuter de vos projets ou de collaborations.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:aya.belghazi@example.com"
                className={`flex items-center gap-3 text-sm group ${dark ? "text-slate-300 hover:text-blue-400" : "text-slate-700 hover:text-blue-600"} transition-colors`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${dark ? "bg-[#0f1117] border border-[#2a2f42]" : "bg-slate-50 border border-slate-200"}`}>
                  <Mail size={16} className={dark ? "text-blue-400" : "text-blue-500"} />
                </div>
                aya.belghazi@example.com
              </a>

              {/* Social links */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${dark ? "border-[#2a2f42] bg-[#0f1117] text-slate-300 hover:border-blue-700 hover:text-blue-400" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:text-blue-600"}`}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {formSent && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm flex items-center gap-2">
                <span>✓</span> Message envoyé avec succès !
              </div>
            )}

            <div>
              <label htmlFor="contact-name" className={labelClass} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Nom
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                placeholder="Votre nom"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                placeholder="votre@email.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                placeholder="Décrivez votre projet ou votre demande..."
                className={`${fieldClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all"
            >
              <Send size={15} />
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}