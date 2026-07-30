import type { Metadata } from "next";
import { fontSans, fontHeading } from "@/lib/fonts";
import "./globals.css";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.motto}`,
  description: SITE_CONFIG.description,
  keywords: ["Greg School", "École Douala", "Formation professionnelle Cameroun", "Développement Web Douala", "Maintenance informatique Akwa"],
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "fr_FR",
    siteName: SITE_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fontSans.variable} ${fontHeading.variable} scroll-smooth`}>
      <body className="bg-brand-bg text-slate-900 font-sans antialiased selection:bg-brand-blue selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
