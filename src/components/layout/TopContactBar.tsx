import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function TopContactBar() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {/* Téléphone */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
            Téléphone RCA
          </span>
          <a
            href={`tel:${SITE_CONFIG.contact.phoneClean}`}
            className="text-xs font-bold text-slate-800 hover:text-brand-blue transition-colors"
          >
            {SITE_CONFIG.contact.phone}
          </a>
        </div>
      </div>

      {/* Email */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
          <Mail className="w-5 h-5" />
        </div>
        <div className="overflow-hidden">
          <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
            E-mail Officiel
          </span>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="text-[11px] font-bold text-slate-800 hover:text-brand-blue transition-colors truncate block"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </div>
      </div>

      {/* Adresse */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
            Localisation RCA
          </span>
          <p className="text-[11px] font-bold text-slate-800 leading-tight">
            {SITE_CONFIG.contact.address} <br />
            <span className="text-[10px] text-slate-500 font-normal">Q. Bruxelles / Bimbo</span>
          </p>
        </div>
      </div>

      {/* Horaires d'ouverture */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
            Horaires d'ouverture
          </span>
          <p className="text-[11px] font-bold text-slate-800 leading-tight">
            Lun - Ven: 07h30 - 17h00 <br />
            Sam: 08h00 - 13h00
          </p>
        </div>
      </div>
    </div>
  );
}
