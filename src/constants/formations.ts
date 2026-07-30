import { Formation } from "@/types/formation";

export const FORMATIONS_DATA: Formation[] = [
  {
    id: "aide-soignante",
    slug: "aide-soignante",
    title: "Aide Soignante",
    category: "Santé & Médical",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 150000,
    description: "Accompagnement des malades, soins de base et hygiène hospitalière sous la supervision de l'équipe médicale.",
    fullDescription: "Formation pratique et théorique certifiante pour travailler dans les centres de santé, hôpitaux et cliniques. Apprenez l'accueil des patients, l'assistance aux soins et l'observation des constantes vitaux.",
    image: "/images/school-activity-1.jpg",
    objectives: [
      "Maîtriser les soins d'hygiène et de confort du patient",
      "Assister l'infirmier dans la réalisation des soins",
      "Surveiller les constantes et l'état général du malade",
      "Respecter l'éthique et l'empathie en milieu médical"
    ],
    prerequisites: "Niveau 3ème ou BEPC minimum.",
    outcomes: ["Aide Soignante en clinique", "Agent de santé communautaire", "Soignant à domicile"],
    isFeatured: true
  },
  {
    id: "soins-infirmiers",
    slug: "soins-infirmiers",
    title: "Soins Infirmiers",
    category: "Santé & Médical",
    duration: "24 mois",
    level: "Niveau Bac / Probatoire",
    priceFCFA: 200000,
    description: "Pratique des soins infirmiers, administration des traitements, urgences et accompagnement clinique.",
    fullDescription: "Formation approfondie préparant aux métiers de la santé. Stage pratique garanti en centre hospitalier.",
    image: "/images/students-flags-1.jpg",
    objectives: [
      "Administrer les traitements médicaux prescrits",
      "Exécuter les pansements et prélèvements",
      "Assurer le suivi des dossiers de soins",
      "Gérer les situations d'urgence médicale"
    ],
    prerequisites: "Niveau Terminale ou Baccalauréat.",
    outcomes: ["Infirmier de santé publique", "Infirmier en clinique privée", "Urgentiste"],
    isFeatured: true
  },
  {
    id: "aide-accoucheuse",
    slug: "aide-accoucheuse",
    title: "Aide Accoucheuse",
    category: "Santé & Maternité",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 160000,
    description: "Assistance en salle d'accouchement, suivi de la femme enceinte et soins du nouveau-né.",
    fullDescription: "Spécialisation dans le suivi des femmes enceintes, l'assistance de la sage-femme et les premiers soins du nourrisson.",
    image: "/images/school-activity-2.jpg",
    objectives: [
      "Assister la sage-femme pendant les accouchements",
      "Proposer les soins d'hygiène à la mère et au bébé",
      "Sensibiliser à la santé maternelle et infantile",
      "Conseiller sur l'allaitement et la nutrition"
    ],
    prerequisites: "BEPC ou niveau 3ème.",
    outcomes: ["Aide Accoucheuse en maternité", "Assistante en centre de santé", "Sage-femme auxiliaire"],
    isFeatured: true
  },
  {
    id: "assistant-de-sante",
    slug: "assistant-de-sante",
    title: "Assistant de Santé",
    category: "Santé & Médical",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 150000,
    description: "Support technique et administratif en cabinet médical et pharmacie.",
    fullDescription: "Formation polyvalente combinant secrétariat médical, gestion des registres de santé et assistance aux praticiens.",
    image: "/images/students-flags-2.jpg",
    objectives: [
      "Gérer l'accueil et les rendez-vous médicaux",
      "Tenir les fiches et dossiers de santé",
      "Conseiller sur l'hygiène et la prévention sanitaire"
    ],
    prerequisites: "Niveau BEPC ou plus.",
    outcomes: ["Assistant en pharmacie", "Secrétaire médical", "Assistant de cabinet"],
    isFeatured: true
  },
  {
    id: "transport-logistique",
    slug: "transport-logistique",
    title: "Transport Logistique",
    category: "Gestion & Commerce",
    duration: "12 mois",
    level: "Niveau Bac / BEPC",
    priceFCFA: 140000,
    description: "Gestion des flux de marchandises, approvisionnement, stockage et gestion de parc de transport.",
    fullDescription: "Apprenez à organiser la chaîne logistique, gérer les entrepôts et optimiser les transports routiers et internationaux.",
    image: "/images/campus-facade.jpg",
    objectives: [
      "Gérer les stocks et les réapprovisionnements",
      "Organiser les plannings de transport",
      "Utiliser les logiciels de gestion de flotte"
    ],
    prerequisites: "Niveau BEPC ou Terminale.",
    outcomes: ["Gestionnaire de stock", "Responsable Logistique", "Agent d'expédition"],
    isFeatured: true
  },
  {
    id: "transit-douane",
    slug: "transit-douane",
    title: "Transit Douane",
    category: "Commerce International",
    duration: "12 mois",
    level: "BEPC / Bac",
    priceFCFA: 150000,
    description: "Dédouanement des marchandises, procédures douanières et législation du commerce transfrontalier.",
    fullDescription: "Formation indispensable pour travailler avec les agences de transit, les ports secs et les autorités douanières.",
    image: "/images/students-flags-1.jpg",
    objectives: [
      "Établir la déclaration en douane des marchandises",
      "Appliquer les réglementations douanières en vigueur",
      "Suivre les dossiers d'import-export"
    ],
    prerequisites: "BEPC ou niveau Bac.",
    outcomes: ["Déclarant en douane", "Agent de transit", "Auxiliaire douanier"],
    isFeatured: false
  },
  {
    id: "couture",
    slug: "couture",
    title: "Couture & Stylisme",
    category: "Artisanat & Mode",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 120000,
    description: "Patronage, coupe, assemblage et confection de vêtements traditionnels et modernes.",
    fullDescription: "Formation 90% pratique en atelier de couture. Confectionnez des tenues scolaires, cérémoniales et haute couture.",
    image: "/images/school-activity-2.jpg",
    objectives: [
      "Prendre les mesures et dessiner des patrons",
      "Maîtriser les machines à coudre industrielles et familiales",
      "Créer ses propres modèles et collections"
    ],
    prerequisites: "Aucun prérequis spécifique.",
    outcomes: ["Styliste-Modéliste", "Chef d'atelier de couture", "Entrepreneur textile"],
    isFeatured: true
  },
  {
    id: "hotellerie",
    slug: "hotellerie",
    title: "Hôtellerie & Restauration",
    category: "Services & Tourisme",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 130000,
    description: "Service en salle, réception hôtelière, cuisine et hébergement.",
    fullDescription: "Préparez-vous aux métiers du tourisme, de la restauration et de la réception dans les établissements hôteliers.",
    image: "/images/kids-singing.jpg",
    objectives: [
      "Accueillir la clientèle et gérer les réservations",
      "Assurer le service en salle et bar",
      "Mettre en œuvre les normes d'hygiène et de sécurité alimentaire"
    ],
    prerequisites: "Sens de l'accueil et présentation soignée.",
    outcomes: ["Réceptionniste d'hôtel", "Gérant de restaurant", "Maître d'hôtel"],
    isFeatured: false
  },
  {
    id: "secretariat-caisse",
    slug: "secretariat-caisse",
    title: "Secrétariat Caisse",
    category: "Gestion & Bureautique",
    duration: "9 mois",
    level: "Tous niveaux",
    priceFCFA: 110000,
    description: "Tenue de caisse, saisie informatique, accueil client et tenue des registres de recettes.",
    fullDescription: "Formation courte axée sur le maniement de caisse, la saisie bureautique et le contrôle des flux d'argent.",
    image: "/images/school-activity-1.jpg",
    objectives: [
      "Encaisser les versements et délivrer les reçus",
      "Utiliser les logiciels de caisse et Word/Excel",
      "Gérer le journal de caisse quotidien"
    ],
    prerequisites: "Niveau 3ème ou BEPC.",
    outcomes: ["Caissier en magasin", "Secrétaire-caissier", "Agent de guichet"],
    isFeatured: false
  },
  {
    id: "secretariat-de-direction",
    slug: "secretariat-de-direction",
    title: "Secrétariat de Direction",
    category: "Administration",
    duration: "12 mois",
    level: "Niveau Bac / BEPC",
    priceFCFA: 140000,
    description: "Rédaction administrative, gestion d'agenda, correspondance et classement des dossiers d'entreprise.",
    fullDescription: "Devenez le bras droit des dirigeants. Maîtrisez la bureautique avancée, la communication et l'organisation.",
    image: "/images/students-flags-2.jpg",
    objectives: [
      "Rédiger les comptes-rendus et courriers officiels",
      "Gérer l'agenda et les réunions de la direction",
      "Classer et archiver la documentation administrative"
    ],
    prerequisites: "BEPC ou niveau Bac.",
    outcomes: ["Assistant de Direction", "Secrétaire de Direction", "Attaché d'administration"],
    isFeatured: true
  },
  {
    id: "gestion-de-caisse",
    slug: "gestion-de-caisse",
    title: "Gestion de Caisse",
    category: "Finance & Comptabilité",
    duration: "6 mois",
    level: "Tous niveaux",
    priceFCFA: 100000,
    description: "Gestion comptable des liquidités, contrôle de caisse et prévention des erreurs financières.",
    fullDescription: "Formation accélérée pour maîtriser la gestion financière des petits et grands points de vente.",
    image: "/images/campus-facade.jpg",
    objectives: [
      "Rapprocher les soldes de caisse",
      "Détecter et corriger les écarts de caisse",
      "Tenir les livres comptables de caisse"
    ],
    prerequisites: "Aisance avec les chiffres.",
    outcomes: ["Chef Caissier", "Gestionnaire de point de vente", "Comptable de caisse"],
    isFeatured: false
  },
  {
    id: "maintenance-reseaux",
    slug: "maintenance-reseaux",
    title: "Maintenance et Réseaux informatiques",
    category: "Informatique & Hardware",
    duration: "12 mois",
    level: "Tous niveaux",
    priceFCFA: 150000,
    description: "Diagnostic d'ordinateurs, montage PC, installation réseau local et maintenance préventive.",
    fullDescription: "Formation 80% pratique sur le matériel informatique, le câblage réseau, la sécurité informatique et les systèmes Windows/Linux.",
    image: "/images/school-activity-1.jpg",
    objectives: [
      "Réparer et dépanner les ordinateurs et imprimantes",
      "Câbler et configurer un réseau informatique LAN",
      "Sécuriser les postes de travail et sauvegarder les données"
    ],
    prerequisites: "Passion pour les nouvelles technologies.",
    outcomes: ["Technicien de maintenance IT", "Administrateur Réseau", "Responsable parc informatique"],
    isFeatured: true
  },
  {
    id: "eleve-instituteur",
    slug: "eleve-instituteur",
    title: "Élève Instituteur",
    category: "Pédagogie & Éducation",
    duration: "12 mois",
    level: "BEPC / Bac",
    priceFCFA: 150000,
    description: "Pédagogie générale, méthodologie d'enseignement primaire et gestion de classe.",
    fullDescription: "Formation diplômante pour devenir enseignant dans le système éducatif primaire public ou privé.",
    image: "/images/kids-singing.jpg",
    objectives: [
      "Concevoir des fiches de cours et des évaluations",
      "Mettre en œuvre les méthodes pédagogiques modernes",
      "Gérer la discipline et l'éveil des enfants"
    ],
    prerequisites: "BEPC ou Baccalauréat.",
    outcomes: ["Enseignant du Primaire", "Instituteur certifié", "Directeur d'école primaire"],
    isFeatured: true
  },
  {
    id: "monitorat",
    slug: "monitorat",
    title: "Monitorat",
    category: "Éducation & Éveil",
    duration: "9 mois",
    level: "Tous niveaux",
    priceFCFA: 120000,
    description: "Encadrement des enfants en Maternelle, jardins d'enfants et centres de loisirs.",
    fullDescription: "Formation spécialisée dans la petite enfance, les activités d'éveil, le chant, le dessin et le soin aux tout-petits.",
    image: "/images/kids-singing.jpg",
    objectives: [
      "Animer les jeux et activités d'éveil de la Maternelle",
      "Assurer la sécurité et l'hygiène des jeunes enfants",
      "Stimuler le développement du langage et de la motricité"
    ],
    prerequisites: "Niveau 3ème ou BEPC.",
    outcomes: ["Monitrice de Maternelle", "Educatrice de la petite enfance", "Angratrice en garderie"],
    isFeatured: true
  }
];
