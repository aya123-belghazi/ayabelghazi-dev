import { useState } from "react";
import ProjectCard, { type Project } from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

// ── Types ──────────────────────────────────────────────────────────────────

interface ProjectsSectionProps {
  dark: boolean;
}

// ── Données ────────────────────────────────────────────────────────────────
// Champs optionnels à remplir pour la fenêtre de détails :
//   context  : pourquoi ce projet existe (texte)
//   features : liste des fonctionnalités
//   images   : captures d'écran, ex. ["/projects/ayauto/1.png", "/projects/ayauto/2.png"]
//              (les fichiers vont dans le dossier public/projects/ayauto/)
//   demo     : lien de la démo en ligne

const projects: Project[] = [
  {
    title: "ERP Gestion Pédagogique",
    subtitle: "Projet de fin d'études · ISMONTIC",
    image: "/images/projet-eschool.png",
    description:
      "Plateforme web centralisée pour digitaliser la gestion pédagogique et administrative : notes, absences, emplois du temps et demandes, avec 4 espaces selon le rôle.",
    tags: ["React", "Laravel", "MySQL", "Tailwind CSS", "REST API"],
    accent: "bg-violet-500",
    icon: "🎓",

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/ISMONTIC-ERP-Vitrine",

    // ── Contenu de la fenêtre « Voir détails » ──
    context:
      "Projet de fin d'études réalisé en équipe de trois pour l'ISMONTIC (ISTA NTIC Tanger). Les notes, absences, documents et demandes administratives étaient gérés de façon traditionnelle, ce qui faisait perdre du temps. La plateforme remplace ces démarches par un système centralisé, sécurisé et responsive, avec une API REST Laravel, une interface React, des maquettes Figma et un suivi Scrum sur Jira.",

    features: [
      "Visiteur : filières, staff, actualités, carte interactive, FAQ et chatbot",
      "Visiteur : mode clair / sombre et formulaire de contact",
      "Directeur : tableau de bord avec indicateurs clés et alertes automatiques",
      "Directeur : planification, import Excel des emplois du temps et gestion des comptes et rôles",
      "Responsable des stagiaires : suivi des absences, justificatifs et attestations avec rendez-vous",
      "Statistiques d'absences avec export PDF / Excel et alerte de dépassement de seuil",
      "Formateur : emploi du temps, appel avec liste automatique, retards et justificatifs",
      "Formateur : saisie des notes par groupe, module et type d'évaluation",
      "Stagiaire : tableau de bord avec notes, moyenne, taux de présence et prochains cours",
      "Stagiaire : emploi du temps en PDF, documents, annonces et couverture médicale",
      "Stagiaire : réclamations avec pièces jointes et demandes d'attestations",
      "Accès centralisé aux ressources d'e-learning",
    ],

    contribution: [
      "Conception de l'architecture de navigation : sitemap global et diagramme de flux",
      "Création de la charte graphique de l'ISMONTIC (logo, couleurs, typographie)",
      "Développement des pages Filières et Staff de l'espace visiteur",
      "Développement des pages Documents et E-learning de l'espace stagiaire",
      "Architecture des données mock pour développer l'interface avant l'API",
      "Back-end Laravel : API des espaces Directeur et Responsable des stagiaires",
      "Création des seeders et des squelettes de contrôleurs de l'API",
      "Tests croisés de l'espace Formateur et préparation de la démo de soutenance",
    ],

    images: [
      "/projects/erp/01-accueil.png",
      "/projects/erp/07-faq-chatbot.png",
      "/projects/erp/03-dashboard-admin.png",
      "/projects/erp/08-admin-import-emploi-du-temps.png",
      "/projects/erp/04-formateur-absences.png",
      "/projects/erp/05-stagiaire-dashboard.png",
    ],
  },
  {
    title: "RentFlow Pro",
    subtitle: "SaaS de location de voitures · Projet de stage",
    description:
      "Plateforme SaaS pour agences de location : site vitrine, gestion des collaborateurs, rôles et permissions, contrats PDF avec signature électronique et éditeur visuel de contrats.",
    tags: ["React", "Tailwind CSS", "Laravel", "MySQL"],
    accent: "bg-blue-600",
    icon: "🚗",
    image: "/projects/rentflowpro/01-accueil.png", // petite capture affichée dans la carte

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/RentFlowPro-Vitrine",

    context:
      "Projet réalisé pendant mon stage de fin de formation à l'agence digitale Crafters (Tanger), du 27 avril au 27 mai 2026, à distance. RentFlow Pro centralise la gestion d'une agence de location de voitures dans une application API-First : interface React, API REST Laravel et base de données MySQL de 31 tables. Les données affichées sont des données de test.",

    features: [
      "Site vitrine public avec avantages de l'agence et formulaire de contact",
      "Authentification sécurisée par jetons (Laravel Sanctum)",
      "Contrôle d'accès par rôles et permissions (RBAC) avec menu adapté au profil",
      "Interface d'administration des rôles : audit des privilèges, création et édition de rôles",
      "Gestion des collaborateurs : filtres, statuts, archives et documents numérisés",
      "Contrats de location filtrables par type et par statut",
      "Génération du contrat en PDF, envoi par e-mail ou WhatsApp",
      "Signature électronique sur écran tactile",
      "Contract Builder : éditeur glisser-déposer avec variables dynamiques",
    ],

    contribution: [
      "Site vitrine public : accueil, à propos, contact et avantages",
      "Gestion des collaborateurs : liste, ajout, modification, archivage et fiche détaillée",
      "Rôles et permissions : Spatie Laravel Permission, API de gestion et protection des routes",
      "Gestion des contrats : liste, détail, génération PDF, envoi par e-mail et historique",
      "Contract Builder : modèles de contrats, éditeur glisser-déposer et API de sauvegarde",
    ],

    images: [
      "/projects/rentflowpro/01-accueil.png",
      "/projects/rentflowpro/03-connexion.png",
      "/projects/rentflowpro/04-dashboard-super-admin.png",
      "/projects/rentflowpro/05-dashboard-agent-commercial.png",
      "/projects/rentflowpro/06-collaborateurs.png",
      "/projects/rentflowpro/08-roles-privileges.png",
      "/projects/rentflowpro/09-contract-builder.png",
      "/projects/rentflowpro/10-contrats-location.png",
      "/projects/rentflowpro/11-detail-contrat.png",
      "/projects/rentflowpro/13-contrat-pdf.png",
    ],
  },
   {
    title: "iShop",
    subtitle: "Application e-commerce · Projet personnel",
    description:
      "Boutique en ligne de produits Apple avec espace client et tableau de bord administrateur : catalogue filtrable, favoris, panier et gestion des commandes.",
    tags: ["React", "Redux", "CSS3"],
    accent: "bg-slate-700",
    icon: "🛍️",
    image: "/images/projet-ecommerce-react.png", // petite capture affichée dans la carte

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/iShop-Vitrine",

    context:
      "Projet personnel réalisé en 2026 pour mettre en pratique React après son apprentissage. Application front-end sans back-end : les données sont simulées côté client et le paiement est simulé par une page de validation de commande.",

    features: [
      "Accueil avec carrousel et mode clair / sombre",
      "Catalogue filtrable par catégorie, prix maximum et recherche",
      "Aperçu rapide des produits, favoris et panier",
      "Validation de commande avec paiement simulé",
      "Connexion avec deux rôles : client et administrateur",
      "Espace client : tableau de bord, commandes, adresses et informations personnelles",
      "Espace admin : tableau de bord avec indicateurs et alertes (commandes en attente, ruptures de stock)",
      "Espace admin : gestion des produits, des catégories et des commandes",
      "Mise à jour du statut des commandes (en attente, expédiée, livrée, annulée)",
    ],

    contribution: [
      "Projet réalisé seule, de la conception de l'interface au développement complet",
      "Gestion de l'état global avec Redux",
      "Deux espaces distincts selon le rôle : client et administrateur",
    ],

    images: [
      "/projects/ishop/01-accueil.png",
      "/projects/ishop/03-boutique.png",
      "/projects/ishop/02-accueil-mode-sombre.png",
      "/projects/ishop/06-espace-client.png",
      "/projects/ishop/08-admin-dashboard.png",
      "/projects/ishop/09-admin-produits.png",
    ],
  },
  {
    title: "MediCare",
    subtitle: "Gestion de cabinet médical · Projet personnel",
    description:
      "Application de gestion de cabinet médical : patients, rendez-vous, consultations, ordonnances, facturation, pharmacie et laboratoire, avec accès sécurisé par rôle (JWT).",
    tags: ["React", "TypeScript", "Tailwind CSS", "Python", "MongoDB"],
    accent: "bg-teal-500",
    icon: "🩺",
    image: "/projects/medicare/01-tableau-de-bord.png", // petite capture affichée dans la carte

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/MediCare-Vitrine",

    context:
      "Projet personnel réalisé en 2026 pour appliquer React avec un back-end Python et une base de données NoSQL (MongoDB). L'application centralise la gestion d'un cabinet médical et protège l'accès aux données par authentification JWT et contrôle des rôles. Les données affichées sont fictives.",

    features: [
      "Tableau de bord avec indicateurs, graphique des rendez-vous et revenus, et répartition par spécialité",
      "Gestion des patients et des médecins (recherche, filtres, statuts, disponibilité)",
      "Rendez-vous en vue liste et en calendrier hebdomadaire",
      "Consultation avec constantes vitales, alerte d'allergie, diagnostic et plan de traitement",
      "Ordonnances avec détection des interactions médicamenteuses et signature électronique",
      "Facturation : suivi des paiements, part de l'assurance et solde",
      "Pharmacie : stock, alertes de stock bas et dates d'expiration",
      "Laboratoire : demandes d'analyses et consultation des résultats",
      "Authentification JWT avec trois rôles : Admin, Médecin et Réceptionniste",
      "Accès refusé (erreur 403) aux ressources non autorisées pour le rôle",
      "Mode clair / sombre et paramètres de notifications",
    ],

    contribution: [
      "Projet réalisé seule, du front-end au back-end",
      "Développement de l'API en Python avec une base de données MongoDB",
      "Authentification JWT et contrôle d'accès par rôle",
      "Interface React et TypeScript avec tableau de bord, graphiques et mode sombre",
    ],

    images: [
      "/projects/medicare/01-tableau-de-bord.png",
      "/projects/medicare/02-patients.png",
      "/projects/medicare/06-consultation.png",
      "/projects/medicare/07-ordonnances.png",
      "/projects/medicare/08-facturation.png",
      "/projects/medicare/09-pharmacie.png",
    ],
  },
   {
    title: "MonPortfolio",
    subtitle: "Générateur de portfolios · Projet de fin de module PHP",
    description:
      "Application web pour créer, consulter, modifier et supprimer des portfolios en ligne, avec authentification, envoi d'image et export PDF. PHP et MySQL.",
    tags: ["PHP", "MySQL", "HTML", "CSS3"],
    accent: "bg-indigo-500",
    icon: "🗂️",
    image: "/projects/monportfolio/01-accueil.png", // petite capture affichée dans la carte

    // Dépôt vitrine public (le code source reste privé)
    link: "https://github.com/aya123-belghazi/MonPortfolio-Vitrine",

    context:
      "Projet pratique de fin de module d'apprentissage de PHP, réalisé en 2025. L'objectif : comprendre comment relier PHP à une base de données MySQL avec des relations entre les tables, et développer un CRUD complet avec authentification.",

    features: [
      "Inscription et connexion par nom d'utilisateur et mot de passe",
      "Formulaire de création : profil, image, titre, à propos et compétences",
      "Ajout de projets avec description, e-mail de contact, LinkedIn et GitHub",
      "Liste des portfolios sous forme de cartes",
      "Consultation détaillée d'un portfolio",
      "Modification et suppression d'un portfolio",
      "Envoi d'une image de profil (JPG, PNG, GIF)",
      "Impression et enregistrement du portfolio en PDF",
    ],

    contribution: [
      "Développement en PHP : authentification et CRUD complet",
      "Conception de la base de données MySQL avec relations entre les tables",
      "Gestion de l'envoi de fichiers (image de profil)",
      "Création de l'interface en HTML et CSS",
    ],

    images: [
      "/projects/monportfolio/01-accueil.png",
      "/projects/monportfolio/02-connexion.png",
      "/projects/monportfolio/03-creer-portfolio.png",
      "/projects/monportfolio/04-creer-portfolio-suite.png",
      "/projects/monportfolio/05-liste-portfolios.png",
      "/projects/monportfolio/06-detail-portfolio.png",
      "/projects/monportfolio/07-detail-contact-pdf.png",
    ],
  },
  {
    title: "Dar L'Hout",
    subtitle: "Site vitrine de restaurant · WordPress",
    description:
      "Site de restaurant à Tanger avec menu, réservation en ligne, contact et traduction automatique en plusieurs langues. WordPress et Elementor.",
    tags: ["WordPress", "Elementor", "WPForms", "Yoast SEO"],
    accent: "bg-sky-500",
    icon: "🐟",
    image: "/projects/darlhout/01-accueil.png", // petite capture affichée dans la carte

    // Dépôt vitrine public (les fichiers du site restent privés)
    link: "https://github.com/aya123-belghazi/DarLHout-Vitrine",

    context:
      "Site vitrine d'un restaurant de poissons et fruits de mer à Tanger. Le design est entièrement créé sur mesure avec Elementor, sans coder en PHP ni en HTML. Le site compte 6 pages (accueil, à propos, menu, réservation, confirmation, contact) et permet de réserver une table en ligne.",

    features: [
      "6 pages : accueil, à propos, menu, réservation, confirmation et contact",
      "Design sur mesure avec Elementor",
      "Site multilingue avec traduction automatique (français, arabe, anglais et autres langues)",
      "Réservation en ligne avec page de confirmation et enregistrement des réservations en base de données",
      "Bouton WhatsApp flottant pour réserver ou commander rapidement",
      "Page contact avec carte, horaires, réseaux sociaux et formulaire",
      "Référencement optimisé avec Yoast SEO",
      "Sécurité et sauvegardes avec Wordfence et UpdraftPlus",
      "Performance optimisée avec WP-Optimize",
    ],

    contribution: [
      "Conception et création du site avec WordPress et Elementor",
      "Mise en place des formulaires de réservation et de contact (WPForms et WPFormsDB)",
      "Site multilingue avec GTranslate et bouton WhatsApp avec Joinchat",
      "Sécurité, sauvegardes, performance et référencement du site",
    ],

    images: [
      "/projects/darlhout/01-accueil.png",
      "/projects/darlhout/02-accueil-anglais.png",
      "/projects/darlhout/03-selecteur-langues.png",
      "/projects/darlhout/04-a-propos.png",
      "/projects/darlhout/05-menu.png",
      "/projects/darlhout/06-reservation-formulaire.png",
      "/projects/darlhout/07-reservation-confirmee.png",
      "/projects/darlhout/08-contact-carte-horaires.png",
      "/projects/darlhout/09-contact-formulaire.png",
      "/projects/darlhout/10-whatsapp-joinchat.png",
    ],
  },
 
];

// ── Projects Section ───────────────────────────────────────────────────────

export default function ProjectsSection({ dark }: ProjectsSectionProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p
            className={`font-mono text-xs uppercase tracking-widest mb-3 ${dark ? "text-blue-400" : "text-blue-600"}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            03 — Projets
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Réalisations récentes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              dark={dark}
              onOpenDetails={setSelected}
            />
          ))}
        </div>
      </div>
      {/* Fenêtre de détails : affichée seulement quand `selected` n'est pas null */}
      <ProjectDetail
        project={selected}
        dark={dark}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}