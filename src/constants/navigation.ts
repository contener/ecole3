import { NavItem } from "@/types/nav-item";

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  {
    id: "accueil",
    label: "Accueil",
    href: "#hero",
    iconName: "Home",
    options: [
      { id: "vision", label: "Notre Vision 2026", href: "#hero", description: "Format d'excellence et de rigueur" },
      { id: "why-us", label: "Pourquoi Greg School ?", href: "#why-choose-us", description: "Les 5 piliers de notre éducation" },
      { id: "stats", label: "Chiffres Clés", href: "#why-choose-us", description: "98% de réussite aux examens" },
    ]
  },
  {
    id: "a-propos",
    label: "À propos",
    href: "#why-choose-us",
    iconName: "Info",
    options: [
      { id: "histoire", label: "Histoire & Fondations", href: "#why-choose-us", description: "Plus de 10 ans d'histoire à Douala" },
      { id: "valeurs", label: "Valeurs & Discipline", href: "#why-choose-us", description: "La charte d'excellence des élèves" },
      { id: "infrastructures", label: "Salles TP & Campus", href: "#galerie", description: "Équipements informatiques de pointe" },
    ]
  },
  {
    id: "formations",
    label: "Formations",
    href: "#formations",
    iconName: "GraduationCap",
    badge: "5 Phares",
    options: [
      { id: "f-web", label: "Développement Web", href: "#formations", description: "Fullstack, Modern Web & Apps (150.000 FCFA)" },
      { id: "f-net", label: "Réseaux & Sécurité", href: "#formations", description: "Cisco, Sécurité & Admin Système (140.000 FCFA)" },
      { id: "f-maint", label: "Maintenance Informatique", href: "#formations", description: "Diagnostic & Hardware (100.000 FCFA)" },
      { id: "f-mkt", label: "Marketing Digital", href: "#formations", description: "SEO, Ads & Social Media (120.000 FCFA)" },
      { id: "f-bureau", label: "Bureautique Avancée", href: "#formations", description: "Pack Office & Gestion (80.000 FCFA)" },
    ]
  },
  {
    id: "admissions",
    label: "Admissions",
    href: "#cta-banner",
    iconName: "FileCheck",
    options: [
      { id: "adm-cond", label: "Conditions d'Accès", href: "#cta-banner", description: "Requis pour chaque filière" },
      { id: "adm-fees", label: "Frais & Échéances", href: "#cta-banner", description: "Possibilité de paiement en tranches" },
      { id: "adm-dossier", label: "Pièces à Fournir", href: "#cta-banner", description: "Acte de naissance, diplômes, photos" },
    ]
  },
  {
    id: "equipe",
    label: "Équipe pédagogique",
    href: "#why-choose-us",
    iconName: "Users",
    options: [
      { id: "prof-it", label: "Ingénieurs & Formateurs IT", href: "#why-choose-us", description: "Experts certifiés du secteur" },
      { id: "direction", label: "Direction Académique", href: "#why-choose-us", description: "Encadrement et suivi personnalisé" },
    ]
  },
  {
    id: "galerie",
    label: "Galerie",
    href: "#galerie",
    iconName: "Image",
    options: [
      { id: "gal-campus", label: "Locaux & Salles Informatiques", href: "#galerie", description: "Aperçu de nos laboratoires" },
      { id: "gal-events", label: "Soutenances & Diplômes", href: "#galerie", description: "Moments forts de l'année" },
    ]
  },
  {
    id: "actualites",
    label: "Actualités",
    href: "#actualites",
    iconName: "Newspaper",
    badge: "Nouveau",
    options: [
      { id: "act-ia", label: "Nouveau Programme IA", href: "#actualites", description: "Intégration de l'IA générative" },
      { id: "act-jpo", label: "Journées Portes Ouvertes", href: "#actualites", description: "Sessions de démonstration publiques" },
      { id: "act-res", label: "Résultats Examens 2024", href: "#actualites", description: "Taux de réussite de 92%" },
    ]
  },
  {
    id: "temoignages",
    label: "Témoignages",
    href: "#actualites",
    iconName: "MessageSquare",
    options: [
      { id: "tem-alumni", label: "Paroles d'Anciens Élèves", href: "#actualites", description: "Insertion en entreprise" },
      { id: "tem-parents", label: "Avis des Parents", href: "#actualites", description: "Retours sur la discipline" },
    ]
  },
  {
    id: "partenaires",
    label: "Partenaires",
    href: "#footer",
    iconName: "Building2",
    options: [
      { id: "part-stage", label: "Entreprises Partenaires Stage", href: "#footer", description: "Plus de 25 entreprises affiliées" },
    ]
  },
  {
    id: "blog",
    label: "Blog",
    href: "#actualites",
    iconName: "BookOpen",
    options: [
      { id: "blog-tips", label: "Conseils Carrière Tech", href: "#actualites", description: "Comment réussir son insertion" },
    ]
  },
  {
    id: "faq",
    label: "FAQ",
    href: "#footer",
    iconName: "HelpCircle",
    options: [
      { id: "faq-gen", label: "Questions Fréquentes", href: "#footer", description: "Réponses immédiates" },
    ]
  },
  {
    id: "contact",
    label: "Contact",
    href: "#footer",
    iconName: "Mail",
    options: [
      { id: "cnt-loc", label: "Secrétariat Akwa", href: "#footer", description: "Douala - Rue Pau" },
      { id: "cnt-form", label: "Nous Écrire un Message", href: "#footer", description: "Réponse sous 24h" },
    ]
  }
];

export const HEADER_NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#why-choose-us" },
  { label: "Formations", href: "#formations" },
  { label: "Admissions", href: "#cta-banner" },
  { label: "Contact", href: "#footer" },
];
