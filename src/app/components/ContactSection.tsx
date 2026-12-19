import { useState } from "react";
import { Check, Copy, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE, sectionNumber } from "./siteInfo";
import { useCopyToClipboard } from "./useCopyToClipboard";

// ── Types ──────────────────────────────────────────────────────────────────

interface ContactSectionProps {
  dark: boolean;
}

type SendStatus = "idle" | "sending" | "sent" | "error";

// ── Coordonnées (elles viennent de siteInfo.ts) ────────────────────────────

const EMAIL = SITE.email;
const PHONE_LABEL = SITE.phoneLabel;
const PHONE_LINK = SITE.phoneLink;
const LOCATION = SITE.location;

// Service d'envoi du formulaire (voir les explications) :
// l'adresse est lue dans le fichier .env : VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
// Sans cette variable, le bouton ouvre la messagerie du visiteur avec le message pré-rempli.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

const socialLinks = [
  { icon: <Github size={18} />, label: "GitHub", href: SITE.github },
  { icon: <Linkedin size={18} />, label: "LinkedIn", href: SITE.linkedin },
];

// ── Contact Section ────────────────────────────────────────────────────────

export default function ContactSection({ dark }: ContactSectionProps) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState(""); // champ piège pour les robots (invisible)
  const [status, setStatus] = useState<SendStatus>("idle");
  const { copied, copy } = useCopyToClipboard();

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return; // un robot a rempli le champ caché : on ignore
    setStatus("sending");

    try {
      if (FORM_ENDPOINT) {
        // Envoi réel via le service configuré (Formspree)
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error("Envoi refusé");
      } else {
        // Aucun service configuré : on ouvre la messagerie avec le message pré-rempli
        const subject = encodeURIComponent(`Contact portfolio — ${formState.name}`);
        const body = encodeURIComponent(`${formState.message}\n\n${formState.name} (${formState.email})`);
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      }

      setStatus("sent");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  // Classes communes aux champs du formulaire
  const fieldClass = `w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${dark ? "bg-[#0f1117] border-[#2a2f42] text-slate-200 placeholder-slate-600 focus:border-blue-600" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-400"} focus:ring-2 focus:ring-blue-500/20`;

  const labelClass = `block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`;

  // Classes d'une ligne de coordonnées (email, téléphone)
  const rowClass = `flex items-center gap-3 text-sm ${dark ? "text-slate-300 hover:text-blue-400" : "text-slate-700 hover:text-blue-600"} transition-colors`;
  const iconBoxClass = `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${dark ? "bg-[#0f1117] border border-[#2a2f42]" : "bg-slate-50 border border-slate-200"}`;
  const iconClass = dark ? "text-blue-400" : "text-blue-500";

  return (
    <section id="contact" className={`py-24 px-6 ${dark ? "bg-[#1a1d27]" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {sectionNumber("contact")} — Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Travaillons ensemble
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left: info */}
          <div>
            <p className={`text-base leading-relaxed mb-8 ${dark ? "text-slate-400" : "text-slate-600"}`}>
              Je suis actuellement à la recherche d'un stage ou d'un emploi en développement web Full Stack. N'hésitez pas à me contacter pour discuter de vos projets ou d'une collaboration.
            </p>

            <div className="space-y-4">
              {/* E-mail : lien + bouton « Copier » (utile si aucune messagerie ne s'ouvre) */}
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${EMAIL}`} className={rowClass}>
                  <div className={iconBoxClass}>
                    <Mail size={16} className={iconClass} />
                  </div>
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={() => copy(EMAIL)}
                  aria-label="Copier l'adresse e-mail"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${dark ? "border-[#2a2f42] text-slate-400 hover:text-blue-400 hover:border-blue-700" : "border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300"}`}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? "Copié !" : "Copier"}
                </button>
              </div>

              {/* Supprime ce bloc si tu ne veux pas afficher ton numéro publiquement */}
              <a href={PHONE_LINK} className={rowClass}>
                <div className={iconBoxClass}>
                  <Phone size={16} className={iconClass} />
                </div>
                {PHONE_LABEL}
              </a>

              <div className={`flex items-center gap-3 text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}>
                <div className={iconBoxClass}>
                  <MapPin size={16} className={iconClass} />
                </div>
                {LOCATION}
              </div>

              {/* Social links */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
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
            {/* Messages d'état : succès ou erreur */}
            <div aria-live="polite">
              {status === "sent" && (
                <div className={`p-4 rounded-xl border text-sm flex items-center gap-2 ${dark ? "bg-emerald-950/30 border-emerald-800 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"}`}>
                  <span>✓</span>
                  {FORM_ENDPOINT ? "Message envoyé avec succès !" : `Si votre messagerie ne s'ouvre pas, écrivez-moi à ${EMAIL}.`}
                </div>
              )}
              {status === "error" && (
                <div className={`p-4 rounded-xl border text-sm ${dark ? "bg-red-950/30 border-red-800 text-red-400" : "bg-red-50 border-red-200 text-red-700"}`}>
                  L'envoi a échoué. Réessayez ou écrivez-moi directement à{" "}
                  <a href={`mailto:${EMAIL}`} className="underline font-semibold">{EMAIL}</a>.
                </div>
              )}
            </div>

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

            {/* Champ piège invisible : seuls les robots le remplissent */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Ne pas remplir</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all"
            >
              {status === "sending" ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              {status === "sending" ? "Envoi en cours..." : "Envoyer le message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}