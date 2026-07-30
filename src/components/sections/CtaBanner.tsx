"use client";

import React from "react";
import { GraduationCap, Mail, UserPlus } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

interface CtaBannerProps {
  onOpenContactModal?: () => void;
  onOpenAdmissionModal?: () => void;
}

export function CtaBanner({ onOpenContactModal, onOpenAdmissionModal }: CtaBannerProps) {
  return (
    <section id="cta-banner" className="mb-12">
      <div className="relative bg-gradient-to-r from-brand-blue via-blue-700 to-blue-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Background Decorative Icon */}
        <div className="absolute -left-6 -bottom-8 opacity-10 pointer-events-none">
          <GraduationCap className="w-64 h-64 text-white" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-xl space-y-2 text-center md:text-left flex items-start gap-4">
          <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/10 border border-white/20 items-center justify-center text-brand-gold flex-shrink-0 mt-1">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-white">
              Prêt à construire votre avenir ?
            </h2>
            <p className="text-sm text-blue-100 font-medium">
              Rejoignez {SITE_CONFIG.name} et développez vos compétences pour réussir demain.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
          <button
            onClick={onOpenContactModal}
            className="px-5 py-3 bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all duration-200 flex items-center gap-2 active:scale-95"
          >
            <Mail className="w-4 h-4 text-brand-blue" />
            <span>Nous contacter</span>
          </button>

          <button
            onClick={onOpenAdmissionModal}
            className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl transition-all duration-200 flex items-center gap-2 active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>S'inscrire maintenant</span>
          </button>
        </div>
      </div>
    </section>
  );
}
