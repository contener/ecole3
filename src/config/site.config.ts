import { SITE_CONFIG } from "@/constants/site";

export const siteConfig = {
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: "https://gregschool.com",
  ogImage: "https://gregschool.com/images/og/default.jpg",
  links: {
    facebook: SITE_CONFIG.socials.facebook,
    instagram: SITE_CONFIG.socials.instagram,
    linkedin: SITE_CONFIG.socials.linkedin,
    youtube: SITE_CONFIG.socials.youtube,
  },
};
