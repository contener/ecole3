import { FORMATIONS_DATA } from "@/constants/formations";
import { Formation } from "@/types/formation";

export async function getFormations(): Promise<Formation[]> {
  return FORMATIONS_DATA;
}

export async function getFeaturedFormations(): Promise<Formation[]> {
  return FORMATIONS_DATA.filter((f) => f.isFeatured);
}

export async function getFormationBySlug(slug: string): Promise<Formation | undefined> {
  return FORMATIONS_DATA.find((f) => f.slug === slug);
}
