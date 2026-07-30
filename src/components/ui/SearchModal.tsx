"use client";

import React, { useState } from "react";
import { Search, X, BookOpen, GraduationCap, ArrowRight } from "lucide-react";
import { FORMATIONS_DATA } from "@/constants/formations";
import { Formation } from "@/types/formation";
import { formatCurrencyFCFA } from "@/lib/utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFormation: (formation: Formation) => void;
}

export function SearchModal({ isOpen, onClose, onSelectFormation }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const filteredFormations = FORMATIONS_DATA.filter((f) =>
    f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-100 overflow-hidden relative">
        {/* Header Search Input */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-brand-blue flex-shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Rechercher une formation (ex: Infirmier, Transit, Logistique, Couture...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
          {filteredFormations.length > 0 ? (
            filteredFormations.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onClose();
                  onSelectFormation(item);
                }}
                className="p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-brand-blue truncate">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {item.category} • {item.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-bold text-slate-900">
                    {formatCurrencyFCFA(item.priceFCFA)}
                  </span>
                  <ArrowRight className="w-4 h-4 text-brand-blue group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              Aucune formation trouvée pour "{searchTerm}".
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 flex items-center justify-between">
          <span>{filteredFormations.length} formations trouvées</span>
          <span>Appuyez sur Échap pour fermer</span>
        </div>
      </div>
    </div>
  );
}
