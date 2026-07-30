import React from "react";
import { GraduationCap, Users, BookOpen, HeartHandshake, Briefcase } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function WhyChooseUsSection() {
  const pillars = [
    {
      icon: GraduationCap,
      title: "Éducation de qualité",
      description: "Des programmes conçus pour l'excellence académique et professionnelle.",
    },
    {
      icon: Users,
      title: "Encadrement expert",
      description: "Une équipe pédagogique qualifiée, passionnée et dévouée.",
    },
    {
      icon: BookOpen,
      title: "Formations complètes",
      description: "Des formations pratiques et théoriques adaptées au marché du travail.",
    },
    {
      icon: HeartHandshake,
      title: "Valeurs et discipline",
      description: "Nous formons des citoyens responsables, éthiques et engagés.",
    },
    {
      icon: Briefcase,
      title: "Insertion professionnelle",
      description: "Un accompagnement vers l'emploi et l'entrepreneuriat.",
    },
  ];

  return (
    <section id="why-choose-us" className="mb-12">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
          Pourquoi choisir <span className="text-brand-blue">{SITE_CONFIG.name}</span> ?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Un environnement d'apprentissage moderne et stimulant.
        </p>
      </div>

      {/* 5 Cards Row Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="text-sm font-bold text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">
                {pillar.title}
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
