export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'NOUVEAUTÉ' | 'ÉVÉNEMENT' | 'RÉSULTAT' | 'SÉMINAIRE' | 'BLOG';
  date: string;
  summary: string;
  content?: string;
  image: string;
  author?: {
    name: string;
    role: string;
    avatar: string;
  };
  isFeatured?: boolean;
}
