import React from "react";
import { Baby, School, GraduationCap, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function SchoolLevelsSection() {
  const levels = [
    {
      icon: Baby,
      title: "Enseignement Maternelle",
      badge: "Petite à Grande Section",
      color: "from-pink-500 to-rose-600",
      bgColor: "bg-pink-50 text-pink-700 border-pink-200",
      description: "Éveil, socialisation et apprentissages fondamentaux pour les tout-petits dans un cadre sécurisé.",
      classes: ["Petite Section", "Moyenne Section", "Grande Section"],
    },
    {
      icon: School,
      title: "Enseignement Primaire",
      badge: "du CI au CM2",
      color: "from-blue-600 to-indigo-700",
      bgColor: "bg-blue-50 text-brand-blue border-blue-200",
      description: "Lecture, écriture, calcul, sciences et bilinguisme préparant au Concours d'Entrée en 6ème.",
      classes: ["CI (Cours Initiatique)", "CP (Cours Préparatoire)", "CE1 & CE2", "CM1 & CM2"],
    },
    {
      icon: GraduationCap,
      title: "Lycée & Enseignement Secondaire",
      badge: "de la 6ème en Terminale",
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50 text-amber-800 border-amber-200",
      description: "Formation académique rigoureuse couvrant toutes les séries de l'Enseignement Général et Technique.",
      classes: ["Série A (Lettres & Philosophie)", "Série B (Économique & Sociale)", "Série C (Mathématiques & Physiques)", "Série D (Sciences Naturelles)", "Série AB & S"],
    },
  ];

  return (
    <section id="niveaux-scolaires" className="mb-12">
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
          Cycle d'Enseignement Général
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
          Nos Niveaux Scolaires & Sédentaires
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          De la toute petite enfance jusqu'au Baccalauréat à l'{SITE_CONFIG.name}.
        </p>
      </div>

      {/* 3 Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {levels.map((level, idx) => {
          const Icon = level.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${level.color} text-white flex items-center justify-center shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${level.bgColor}`}>
                    {level.badge}
                  </span>
                </div>

                {/* Title & Desc */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">
                  {level.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 font-normal">
                  {level.description}
                </p>

                {/* Classes List */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
                    Classes assurées :
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {level.classes.map((cls, cIdx) => (
                      <li key={cIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{cls}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
