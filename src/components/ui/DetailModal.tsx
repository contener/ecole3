"use client";

import React from "react";
import { X, CheckCircle, GraduationCap, Clock, Award } from "lucide-react";
import { Formation } from "@/types/formation";
import { Article } from "@/types/article";
import { formatCurrencyFCFA } from "@/lib/utils";
import { SITE_CONFIG } from "@/constants/site";

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  formation?: Formation | null;
  article?: Article | null;
  onRegister?: () => void;
}

export function DetailModal({
  isOpen,
  onClose,
  title,
  description,
  formation,
  article,
  onRegister,
}: DetailModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 p-6 sm:p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Option Info View */}
        {title && !formation && !article && (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold">
              <GraduationCap className="w-4 h-4 text-brand-gold" />
              <span>Information {SITE_CONFIG.shortName}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 font-heading">{title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{description}</p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 mt-4">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                À propos de cette section
              </h4>
              <p className="text-xs text-slate-500">
                {SITE_CONFIG.name} s'engage à offrir une formation pratique et disciplinée. Pour plus d'informations ou un entretien d'orientation, contactez le secrétariat.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  onClose();
                  if (onRegister) onRegister();
                }}
                className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
        )}

        {/* Formation Detail View */}
        {formation && (
          <div className="space-y-6">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100">
              <img src={formation.image} alt={formation.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-gold text-slate-950 text-[10px] font-extrabold uppercase mb-1 inline-block">
                  {formation.category}
                </span>
                <h2 className="text-2xl font-black font-heading">{formation.title}</h2>
              </div>
            </div>

            {/* Badges Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-blue" />
                <span className="font-medium text-slate-600">Durée :</span>
                <span className="font-bold text-slate-900">{formation.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand-gold" />
                <span className="font-medium text-slate-600">Niveau :</span>
                <span className="font-bold text-slate-900">{formation.level}</span>
              </div>
              <div className="font-black text-brand-blue text-sm">
                {formatCurrencyFCFA(formation.priceFCFA)}
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {formation.fullDescription || formation.description}
            </p>

            {/* Objectives */}
            {formation.objectives && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Objectifs de la formation
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {formation.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  onClose();
                  if (onRegister) onRegister();
                }}
                className="px-6 py-2.5 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                S'inscrire à cette formation
              </button>
            </div>
          </div>
        )}

        {/* Article Detail View */}
        {article && (
          <div className="space-y-4">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-blue text-white text-[10px] font-extrabold uppercase mb-1 inline-block">
                  {article.category}
                </span>
                <h2 className="text-xl font-black font-heading leading-tight">{article.title}</h2>
                <span className="text-[11px] text-blue-200">{article.date}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {article.content || article.summary}
            </p>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-brand-blue text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
