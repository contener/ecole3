"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Quelles sont les pièces à fournir pour l'inscription ?",
      a: "Pour l'Enseignement Général (Maternelle, Primaire, Lycée) ou les Formations Professionnelles, veuillez fournir : un extrait d'acte de naissance, 2 photos d'identité récents, une copie du dernier bulletin ou diplôme, et les frais de pré-inscription.",
    },
    {
      q: "Où se trouvent les différents campus de l'Institut Providence ?",
      a: "Notre campus principal est situé au quartier Bruxelles à Bangui. Nous disposons également d'annexes à Bimbo (Gbangouma et Cité Landja).",
    },
    {
      q: "Les frais de scolarité et de formation peuvent-ils être payés par tranches ?",
      a: "Oui, l'Institut Providence Bilingue propose des facilités de paiement échelonnées en 3 à 4 tranches tout au long de l'année scolaire pour accompagner les familles.",
    },
    {
      q: "Les formations professionnelles sont-elles accompagnées de stages ?",
      a: "Absolument. Toutes nos 14 formations professionnelles (Santé, Infirmerie, Transit, Logistique, Couture, IT) incluent des stages pratiques obligatoires en milieu professionnel à Bangui.",
    },
  ];

  return (
    <section id="faq" className="mb-12">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-card">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Foire Aux Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Questions Fréquentes
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Retrouvez les réponses aux questions sur les admissions à l'{SITE_CONFIG.shortName}.
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-blue flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-500 font-normal leading-relaxed border-t border-slate-50 pt-2 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
