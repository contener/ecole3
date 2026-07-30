import { NavItem } from "@/types/nav-item";

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  {
    id: "accueil",
    label: "Accueil",
    href: "#hero",
    iconName: "Home",
    options: [
      { id: "vision", label: "Notre Vision", href: "#hero", description: "Apprendre • Comprendre • Appliquer" },
      { id: "why-us", label: "Pourquoi l'Institut ?", href: "#why-choose-us", description: "Les 5 piliers de notre éducation" },
      { id: "stats", label: "Localisation Bangui", href: "#why-choose-us", description: "Quartier Bruxelles & Bimbo" },
    ]
  },
  {
    id: "niveaux",
    label: "Niveaux Scolaires",
    href: "#niveaux-scolaires",
    iconName: "GraduationCap",
    badge: "Général",
    options: [
      { id: "mat", label: "Maternelle", href: "#niveaux-scolaires", description: "Petite, Moyenne & Grande Section" },
      { id: "prim", label: "Primaire", href: "#niveaux-scolaires", description: "Du CI au CM2" },
      { id: "lyc", label: "Lycée (Séries A-B-C-D-AB-S)", href: "#niveaux-scolaires", description: "De la 6ème en Terminale" },
    ]
  },
  {
    id: "formations",
    label: "Formations Pros",
    href: "#formations",
    badge: "14 Cursus",
    iconName: "BookOpen",
    options: [
      { id: "f-sante", label: "Santé & Infirmerie", href: "#formations", description: "Aide Soignante, Infirmiers, Accoucheuse" },
      { id: "f-gest", label: "Gestion & Caisse", href: "#formations", description: "Secrétariat, Caisse, Logistique, Transit" },
      { id: "f-tech", label: "Artisanat & IT", href: "#formations", description: "Couture, Maintenance IT, Instituteurs" },
    ]
  },
  {
    id: "admissions",
    label: "Admissions",
    href: "#cta-banner",
    iconName: "FileCheck",
    options: [
      { id: "adm-cond", label: "Conditions d'Accès", href: "#cta-banner", description: "Inscriptions Maternelle à Lycée & Pros" },
      { id: "adm-fees", label: "Frais & Échéances", href: "#cta-banner", description: "Facilités de paiement en tranches" },
    ]
  },
  {
    id: "galerie",
    label: "Galerie Photos",
    href: "#galerie",
    iconName: "Image",
    options: [
      { id: "gal-campus", label: "Campus & Élèves", href: "#galerie", description: "Photos authentiques de l'établissement" },
    ]
  },
  {
    id: "actualites",
    label: "Actualités",
    href: "#actualites",
    iconName: "Newspaper",
    options: [
      { id: "act-jpo", label: "Événements à Bangui", href: "#actualites", description: "Vie de l'école & diplômes" },
    ]
  },
  {
    id: "contact",
    label: "Contact RCA",
    href: "#footer",
    iconName: "Mail",
    options: [
      { id: "cnt-loc", label: "Secrétariat Bruxelles", href: "#footer", description: "Bangui - RCA (+236) 75.53.53.73" },
      { id: "cnt-form", label: "Nous Écrire un Message", href: "#footer", description: "Réponse sous 24h" },
    ]
  }
];

export const HEADER_NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Niveaux Scolaires", href: "#niveaux-scolaires" },
  { label: "Formations Pros", href: "#formations" },
  { label: "Admissions", href: "#cta-banner" },
  { label: "Contact RCA", href: "#footer" },
];
