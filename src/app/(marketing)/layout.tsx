"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DetailModal } from "@/components/ui/DetailModal";
import { ContactModal } from "@/components/ui/ContactModal";
import { AdmissionModal } from "@/components/ui/AdmissionModal";
import { SearchModal } from "@/components/ui/SearchModal";
import { Formation } from "@/types/formation";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [activeModalOption, setActiveModalOption] = useState<{
    title: string;
    description: string;
  } | null>(null);
  const [selectedSearchFormation, setSelectedSearchFormation] = useState<Formation | null>(null);

  const handleSelectOption = (title: string, description: string) => {
    setActiveModalOption({ title, description });
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Persistent Left Sidebar (Desktop ≥ lg) */}
      <div className="hidden lg:block sticky top-0 h-screen flex-shrink-0 z-30">
        <Sidebar
          onOpenContactModal={() => setIsContactOpen(true)}
          onSelectOption={handleSelectOption}
        />
      </div>

      {/* Main Content Scroll Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header
          onOpenAdmissionModal={() => setIsAdmissionOpen(true)}
          onOpenContactModal={() => setIsContactOpen(true)}
          onOpenSearchModal={() => setIsSearchOpen(true)}
        />

        <main className="flex-1 p-3 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <Footer />
      </div>

      {/* Global Interactive Modals */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <AdmissionModal isOpen={isAdmissionOpen} onClose={() => setIsAdmissionOpen(false)} />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectFormation={(item) => setSelectedSearchFormation(item)}
      />

      <DetailModal
        isOpen={!!activeModalOption}
        onClose={() => setActiveModalOption(null)}
        title={activeModalOption?.title}
        description={activeModalOption?.description}
        onRegister={() => setIsAdmissionOpen(true)}
      />

      <DetailModal
        isOpen={!!selectedSearchFormation}
        onClose={() => setSelectedSearchFormation(null)}
        formation={selectedSearchFormation}
        onRegister={() => {
          setSelectedSearchFormation(null);
          setIsAdmissionOpen(true);
        }}
      />
    </div>
  );
}
