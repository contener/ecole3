export interface Formation {
  id: string;
  slug: string;
  title: string;
  category: string;
  duration: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Tous niveaux';
  priceFCFA: number;
  description: string;
  fullDescription?: string;
  image: string;
  objectives: string[];
  prerequisites: string;
  outcomes: string[];
  isFeatured?: boolean;
}
