"use client";

import React, { useState, useEffect } from "react";
import { getFormations } from "@/services/formations.service";
import { getFeaturedNews } from "@/services/news.service";
import { Formation } from "@/types/formation";
import { Article } from "@/types/article";

import { HeroSection } from "@/components/sections/HeroSection";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { SchoolLevelsSection } from "@/components/sections/SchoolLevelsSection";
import { FeaturedFormationsSection } from "@/components/sections/FeaturedFormationsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DetailModal } from "@/components/ui/DetailModal";
import { ContactModal } from "@/components/ui/ContactModal";
import { AdmissionModal } from "@/components/ui/AdmissionModal";

export default function HomePage() {
  const [formations, setFormations] = useState<Formation[]>([]);
  const [newsList, setNewsList] = useState<Article[]>([]);
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      const formRes = await getFormations();
      const newsRes = await getFeaturedNews();
      setFormations(formRes);
      setNewsList(newsRes);
    }
    loadData();
  }, []);

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* 1. Hero Banner */}
      <HeroSection onOpenContactModal={() => setIsContactOpen(true)} />

      {/* 2. Quick Contact Stats Bar */}
      <TopContactBar />

      {/* 3. Pourquoi choisir Institut Providence Bilingue ? */}
      <WhyChooseUsSection />

      {/* 4. Niveaux Scolaires (Maternelle, Primaire, Lycée Séries A-B-C-D-AB-S) */}
      <SchoolLevelsSection />

      {/* 5. Nos 14 Formations Professionnelles */}
      <FeaturedFormationsSection
        formations={formations}
        onSelectFormation={(item) => setSelectedFormation(item)}
      />

      {/* 6. Actualités & Vie de l'Établissement */}
      <NewsSection
        newsList={newsList}
        onSelectArticle={(item) => setSelectedArticle(item)}
      />

      {/* 7. Témoignages Élèves & Parents */}
      <TestimonialsSection />

      {/* 8. Galerie Photos */}
      <GallerySection />

      {/* 9. FAQ Admissions & Formations */}
      <FaqSection />

      {/* 10. Bandeau CTA */}
      <CtaBanner
        onOpenContactModal={() => setIsContactOpen(true)}
        onOpenAdmissionModal={() => setIsAdmissionOpen(true)}
      />

      {/* Modals */}
      <DetailModal
        isOpen={!!selectedFormation}
        onClose={() => setSelectedFormation(null)}
        formation={selectedFormation}
        onRegister={() => {
          setSelectedFormation(null);
          setIsAdmissionOpen(true);
        }}
      />

      <DetailModal
        isOpen={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
        article={selectedArticle}
      />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <AdmissionModal isOpen={isAdmissionOpen} onClose={() => setIsAdmissionOpen(false)} />
    </div>
  );
}
