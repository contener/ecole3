"use client";

import React, { useState } from "react";
import { X, UserPlus, CheckCircle2, GraduationCap } from "lucide-react";
import { FORMATIONS_DATA } from "@/constants/formations";
import { SITE_CONFIG } from "@/constants/site";

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdmissionModal({ isOpen, onClose }: AdmissionModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    selectedFormation: FORMATIONS_DATA[0].id,
    level: "Baccalauréat / Niveau Bac",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3">
          <GraduationCap className="w-4 h-4 text-brand-gold" />
          <span>Inscription en ligne</span>
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900 font-heading mb-1">
          Dossier de candidature
        </h2>
        <p className="text-xs text-slate-500 mb-6 font-medium">
          Pré-inscrivez-vous à une formation de l'{SITE_CONFIG.name}.
        </p>

        {submitted ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 text-center rounded-2xl space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-emerald-900">Pré-inscription enregistrée !</h3>
            <p className="text-xs text-emerald-700">
              Un conseiller d'orientation vous contactera par téléphone sous 24h pour finaliser votre dossier.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nom & Prénom *</label>
              <input
                type="text"
                required
                placeholder="Ex: Emmanuel Eto'o"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="nom@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone *</label>
                <input
                  type="tel"
                  required
                  placeholder="+237 6..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Formation souhaitée *</label>
              <select
                value={formData.selectedFormation}
                onChange={(e) => setFormData({ ...formData, selectedFormation: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              >
                {FORMATIONS_DATA.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.title} ({f.duration} - {f.priceFCFA.toLocaleString("fr-FR")} FCFA)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Niveau d'études actuel</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              >
                <option value="BEPC / Troisième">BEPC / Troisième</option>
                <option value="Probatoire">Probatoire</option>
                <option value="Baccalauréat / Niveau Bac">Baccalauréat / Niveau Bac</option>
                <option value="Licence / BAC+3">Licence / BAC+3</option>
                <option value="Professionnel en reconversion">Professionnel en reconversion</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Valider ma pré-inscription</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
