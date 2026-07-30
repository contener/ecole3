"use client";

import React, { useState } from "react";
import { Formation } from "@/types/formation";
import { formatCurrencyFCFA } from "@/lib/utils";
import { ArrowRight, Clock, Award, Sparkles } from "lucide-react";

interface FeaturedFormationsSectionProps {
  formations: Formation[];
  onSelectFormation: (formation: Formation) => void;
}

export function FeaturedFormationsSection({
  formations,
  onSelectFormation,
}: FeaturedFormationsSectionProps) {
  const [selectedCat, setSelectedCat] = useState<string>("TOUS");

  const categories = ["TOUS", "Santé & Médical", "Gestion & Commerce", "Artisanat & Mode", "Pédagogie & Éducation"];

  const filteredFormations = selectedCat === "TOUS"
    ? formations
    : formations.filter(f => f.category.includes(selectedCat) || (selectedCat === "Santé & Médical" && f.category.includes("Santé")));

  return (
    <section id="formations" className="mb-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Enseignement Technique & Qualifiant</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Nos 14 Formations Professionnelles
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Des cursus qualifiants préparant directement aux métiers de la santé, gestion, artisanat et éducation.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCat === cat
                  ? "bg-brand-blue text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Formations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredFormations.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectFormation(item)}
            className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
          >
            {/* Image Thumbnail */}
            <div className="relative h-40 w-full overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-brand-gold text-slate-950 text-[10px] font-black uppercase">
                {item.category}
              </span>
            </div>

            {/* Content Body */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                {/* Badges: Duration + Level */}
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">
                    <Clock className="w-3 h-3 text-brand-blue" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-brand-blue text-[10px] font-semibold">
                    <Award className="w-3 h-3 text-brand-gold" />
                    {item.level}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-extrabold text-slate-900 mb-1 group-hover:text-brand-blue transition-colors line-clamp-1">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4 font-normal">
                  {item.description}
                </p>
              </div>

              {/* Price Footer & Arrow CTA */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 group-hover:text-brand-blue transition-colors">
                  {formatCurrencyFCFA(item.priceFCFA)}
                </span>

                <div className="w-7 h-7 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors duration-200">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
