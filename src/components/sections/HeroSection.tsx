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
    <section id="hero" className="relative bg-slate-950 text-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-8 min-h-[420px]">
      {/* Background Image - Real Providence School Building */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-building.jpg"
          alt="Bâtiment Institut Providence Bilingue avec Éleves"
          className="w-full h-full object-cover object-top opacity-75 scale-100 transition-all duration-1000"
        />
        {/* Subtle Gradient overlay for crystal clear contrast on all screen sizes */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl px-4 sm:px-8 py-10 sm:py-16 lg:py-24 space-y-4 sm:space-y-6">
        {/* Excellence Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md border border-brand-gold/40 text-brand-gold text-[11px] sm:text-xs font-semibold tracking-wide shadow-lg">
          <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">Établissement Bilingue & Professionnel à Bangui</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-tight text-white drop-shadow-md">
          Bienvenue à <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-amber-200 to-amber-400">
            {SITE_CONFIG.name}
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-slate-100 text-xs sm:text-base lg:text-lg max-w-2xl font-normal leading-relaxed drop-shadow-sm">
          {SITE_CONFIG.description}
        </p>

        {/* Location Subtext */}
        <div className="text-[10px] sm:text-xs text-amber-200 font-semibold bg-black/50 px-3 py-2 rounded-xl border border-white/10 max-w-xl backdrop-blur-sm leading-relaxed">
          📍 {SITE_CONFIG.contact.addressFull}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            onClick={scrollToFormations}
            className="w-full sm:w-auto px-5 py-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-blue-600/40 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95 group"
          >
            <BookOpen className="w-4 h-4" />
            <span>Nos 14 Formations Professionnelles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenContactModal}
            className="w-full sm:w-auto px-5 py-3 bg-white/95 hover:bg-white text-slate-900 hover:text-brand-blue text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95"
          >
            <Mail className="w-4 h-4" />
            <span>Nous contacter</span>
          </button>
        </div>
      </div>
    </section>
  );
}
