"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DetailModal } from "@/components/ui/DetailModal";
import { ContactModal } from "@/components/ui/ContactModal";
import { AdmissionModal } from "@/components/ui/AdmissionModal";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Modal states for Step 2 interactivity
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [activeModalOption, setActiveModalOption] = useState<{
    title: string;
    description: string;
  } | null>(null);

  const handleSelectOption = (title: string, description: string) => {
    setActiveModalOption({ title, description });
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Persistent Left Sidebar (Desktop ≥ lg) matching im2.png */}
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
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <Footer />
      </div>

      {/* Global Interactive Modals (Step 2) */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <AdmissionModal isOpen={isAdmissionOpen} onClose={() => setIsAdmissionOpen(false)} />
      <DetailModal
        isOpen={!!activeModalOption}
        onClose={() => setActiveModalOption(null)}
        title={activeModalOption?.title}
        description={activeModalOption?.description}
        onRegister={() => setIsAdmissionOpen(true)}
      />
    </div>
  );
}
