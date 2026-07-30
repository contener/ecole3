import { NEWS_DATA } from "@/constants/news";
import { Article } from "@/types/article";

export async function getNews(): Promise<Article[]> {
  return NEWS_DATA;
}

export async function getFeaturedNews(): Promise<Article[]> {
  return NEWS_DATA.filter((n) => n.isFeatured);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return NEWS_DATA.find((n) => n.slug === slug);
}
