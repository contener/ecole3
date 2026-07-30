"use client";

import React from "react";
import { ArrowRight, Mail, Sparkles, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

interface HeroSectionProps {
  onOpenContactModal?: () => void;
}

export function HeroSection({ onOpenContactModal }: HeroSectionProps) {
  const scrollToFormations = () => {
    const el = document.querySelector("#formations");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl mb-8">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop"
          alt="Institut Providence Bilingue Campus"
          className="w-full h-full object-cover opacity-30 scale-105 transition-transform duration-10000 ease-out hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl px-8 py-16 sm:py-20 lg:py-24 space-y-6">
        {/* Excellence Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-gold text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Établissement Bilingue d'Excellence à Douala</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-tight text-white drop-shadow-sm">
          Bienvenue à <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-300">
            {SITE_CONFIG.name}
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-slate-200 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
          {SITE_CONFIG.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            onClick={scrollToFormations}
            className="px-6 py-3.5 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-200 flex items-center gap-2.5 active:scale-95 group"
          >
            <BookOpen className="w-4 h-4" />
            <span>Découvrir nos formations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenContactModal}
            className="px-6 py-3.5 bg-white/95 hover:bg-white text-slate-900 hover:text-brand-blue text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all duration-200 flex items-center gap-2.5 active:scale-95"
          >
            <Mail className="w-4 h-4" />
            <span>Nous contacter</span>
          </button>
        </div>
      </div>
    </section>
  );
}
