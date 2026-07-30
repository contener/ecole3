"use client";

import React from "react";
import { Formation } from "@/types/formation";
import { formatCurrencyFCFA } from "@/lib/utils";
import { ArrowRight, Clock, Award } from "lucide-react";

interface FeaturedFormationsSectionProps {
  formations: Formation[];
  onSelectFormation: (formation: Formation) => void;
}

export function FeaturedFormationsSection({
  formations,
  onSelectFormation,
}: FeaturedFormationsSectionProps) {
  return (
    <section id="formations" className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Nos formations phares
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Des cursus certifiants conçus pour l'accès direct au marché du travail.
          </p>
        </div>

        <button
          onClick={() => {
            if (formations[0]) onSelectFormation(formations[0]);
          }}
          className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-hover flex items-center gap-1 group"
        >
          <span>Voir toutes les formations</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 5 Formations Grid matching im2.png layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {formations.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectFormation(item)}
            className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
          >
            {/* Image Thumbnail */}
            <div className="relative h-36 w-full overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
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
                <h3 className="text-sm font-bold text-slate-900 mb-1 group-hover:text-brand-blue transition-colors line-clamp-1">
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
