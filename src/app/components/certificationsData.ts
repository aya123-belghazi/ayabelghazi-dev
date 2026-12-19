export interface Certification {
  title: string;          // nom du certificat
  issuer: string;         // organisme (ex. "Google", "OFPPT", "Coursera"…)
  date: string;           // ex. "Mars 2026"
  description: string;    // 1 à 2 phrases : ce que le certificat prouve
  image: string;          // chemin de l'image (ex. "/certifications/react-meta.png")
  skills?: string[];      // compétences validées (facultatif)
  credentialUrl?: string; // lien pour vérifier le certificat (facultatif)
}

// ── Données ────────────────────────────────────────────────────────────────
// Les images vont dans : public/certifications/
// Pour ajouter un certificat, copie un des blocs ci-dessous et modifie ses champs.
// Les certificats sont affichés dans l'ordre : mets les plus importants en premier.

export const certifications: Certification[] = [
  {
    title: "Developing Front-End Apps with React",
    issuer: "IBM · Coursera",
    date: "Juillet 2026",
    description:
      "Création d'applications web avec React : composants, gestion de l'état et hooks. Certificat délivré par IBM Skills Network.",
    image: "/certifications/react-ibm.jpg",
    skills: ["React", "Composants", "Hooks"],
    credentialUrl: "https://coursera.org/verify/T4Y892B3OOGL",
  },
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM · Coursera",
    date: "Décembre 2026",
    description:
      "Développement d'applications back-end avec Node.js et Express : serveur, routes et API. Certificat délivré par IBM Skills Network.",
    image: "/certifications/node-express-ibm.jpg",
    skills: ["Node.js", "Express", "API"],
    credentialUrl: "https://coursera.org/verify/GB9KMJ1NZP1C",
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta · Coursera",
    date: "Août 2025",
    description:
      "Maîtrise des fondamentaux de JavaScript : variables, fonctions, objets, tableaux et logique de programmation.",
    image: "/certifications/javascript-meta.jpg",
    skills: ["JavaScript"],
    credentialUrl: "https://coursera.org/verify/OK91U1O8M6T8",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta · Coursera",
    date: "Mars 2025",
    description:
      "Découverte des fondamentaux du développement front-end : HTML, CSS et JavaScript pour construire des pages web.",
    image: "/certifications/front-end-meta.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    credentialUrl: "https://coursera.org/verify/0GN7CXQ45QG5",
  },
  {
    title: "Introduction to MongoDB",
    issuer: "MongoDB Inc. · Coursera",
    date: "Décembre 2025",
    description:
      "Introduction aux bases de données NoSQL orientées documents avec MongoDB : collections, documents et requêtes.",
    image: "/certifications/mongodb-coursera.jpg",
    skills: ["MongoDB", "NoSQL"],
    credentialUrl: "https://coursera.org/verify/2E50TCAIE047",
  },
  {
    title: "Introduction to Databases",
    issuer: "Meta · Coursera",
    date: "Septembre 2025",
    description:
      "Concepts des bases de données relationnelles : tables, relations et requêtes SQL.",
    image: "/certifications/databases-meta.jpg",
    skills: ["SQL", "Bases de données"],
    credentialUrl: "https://coursera.org/verify/R315QJV7ZARI",
  },
  {
    title: "Version Control",
    issuer: "Meta · Coursera",
    date: "Septembre 2025",
    description:
      "Gestion de versions avec Git et GitHub : suivi des modifications, branches et travail collaboratif.",
    image: "/certifications/version-control-meta.jpg",
    skills: ["Git", "GitHub"],
    credentialUrl: "https://coursera.org/verify/XML845YJMUW2",
  },
  {
    title: "Maîtriser WordPress 6 pour la création de site web",
    issuer: "Cyberlibris · ScholarVox Skills · OFPPT",
    date: "Avril 2025",
    description:
      "Formation en ligne sur la création de sites web avec WordPress 6, dispensée dans le cadre de ScholarVox Skills.",
    image: "/certifications/wordpress-cyberlibris.jpg",
    skills: ["WordPress"],
  },
];