import { Formation } from "@/types/formation";

export const FORMATIONS_DATA: Formation[] = [
  {
    id: "dev-web",
    slug: "developpement-web",
    title: "Développement Web",
    category: "Informatique & Software",
    duration: "12 mois",
    level: "Débutant",
    priceFCFA: 150000,
    description: "Apprenez à créer des sites web modernes, réactifs et des applications web performantes avec HTML, CSS, JavaScript et React.",
    fullDescription: "Cette formation complète vous prépare aux métiers de Développeur Web Frontend et Fullstack. Vous apprendrez à concevoir des interfaces attrayantes, intégrer des bases de données et déployer des projets professionnels.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    objectives: [
      "Maîtriser HTML5, CSS3, JavaScript moderne (ES6+)",
      "Concevoir des interfaces utilisateurs réactives et adaptatives",
      "Utiliser Git & GitHub pour le travail d'équipe",
      "Déployer des sites et applications web en ligne"
    ],
    prerequisites: "Avoir des notions de base en informatique et une forte motivation.",
    outcomes: ["Développeur Web Frontend", "Intégrateur Web", "Freelance Web Developer"],
    isFeatured: true
  },
  {
    id: "reseaux-securite",
    slug: "reseaux-et-securite",
    title: "Réseaux & Sécurité",
    category: "Infrastructures IT",
    duration: "9 mois",
    level: "Intermédiaire",
    priceFCFA: 140000,
    description: "Maîtrisez l'administration réseau, la configuration d'équipements Cisco et les fondamentaux de la cybersécurité.",
    fullDescription: "Un programme intensif combinant théorie et travaux pratiques sur vrais équipements pour devenir Technicien / Administrateur Réseau certifié.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop",
    objectives: [
      "Configurer des routeurs et switchs Cisco",
      "Mettre en place des réseaux locaux (LAN/WAN)",
      "Secourir et sécuriser les architectures informatiques",
      "Gérer l'annuaire et la sécurité utilisateur"
    ],
    prerequisites: "Connaissance générale du matériel informatique.",
    outcomes: ["Technicien Réseau", "Administrateur Système", "Assistant Cybersécurité"],
    isFeatured: true
  },
  {
    id: "maintenance-info",
    slug: "maintenance-informatique",
    title: "Maintenance Informatique",
    category: "Hardware & Support",
    duration: "6 mois",
    level: "Débutant",
    priceFCFA: 100000,
    description: "Apprenez à diagnostiquer, assembler, entretenir et réparer les ordinateurs de bureau, portables et périphériques.",
    fullDescription: "Devenez l'expert hardware indispensable dans toutes les entreprises. Formation 80% pratique en atelier chez Greg School.",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=800&auto=format&fit=crop",
    objectives: [
      "Diagnostiquer les pannes matérielles et logicielles",
      "Assembler et optimiser un PC de A à Z",
      "Installer et configurer les systèmes d'exploitation (Windows, Linux)",
      "Assurer la maintenance préventive et curative"
    ],
    prerequisites: "Aucun prérequis technique spécifique.",
    outcomes: ["Technicien de Maintenance", "Gestionnaire de Parc Informatique", "Responsable SAV"],
    isFeatured: true
  },
  {
    id: "marketing-digital",
    slug: "marketing-digital",
    title: "Marketing Digital",
    category: "Communication & Web",
    duration: "8 mois",
    level: "Débutant",
    priceFCFA: 120000,
    description: "Développez vos compétences dans le marketing digital, la gestion des réseaux sociaux, le SEO et la création de contenu.",
    fullDescription: "Apprenez à bâtir une stratégie digitale efficace, sponsoriser des campagnes sur Meta/Google et booster la visibilité d'une marque.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    objectives: [
      "Créer et animer des communautés sur les réseaux sociaux",
      "Concevoir des visuels impactants pour le web",
      "Optimiser le référencement naturel (SEO)",
      "Lancer des campagnes publicitaires ciblées (Ads)"
    ],
    prerequisites: "Aisance sur Internet et réseaux sociaux.",
    outcomes: ["Community Manager", "Spécialiste Marketing Digital", "Consultant Web Marketing"],
    isFeatured: true
  },
  {
    id: "bureautique",
    slug: "bureautique",
    title: "Bureautique",
    category: "Gestion & Secrétariat",
    duration: "3 mois",
    level: "Débutant",
    priceFCFA: 80000,
    description: "Maîtrisez les outils bureautiques essentiels (Word, Excel, PowerPoint, Outlook) pour le travail administratif au quotidien.",
    fullDescription: "Formation accélérée pour maîtriser le secrétariat moderne, la création de tableaux automatisés et la rédaction professionnelle.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
    objectives: [
      "Rédiger des documents professionnels impeccables sur Word",
      "Créer des formulaires et calculs automatisés sur Excel",
      "Concevoir des présentations percutantes sur PowerPoint",
      "Organiser la messagerie et les dossiers d'entreprise"
    ],
    prerequisites: "Savoir utiliser un clavier et une souris.",
    outcomes: ["Secrétaire Bureautique", "Assistant Administratif", "Opérateur de Saisie"],
    isFeatured: true
  }
];
