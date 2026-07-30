import React from "react";
import { Quote, Star, UserCheck } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Jeanne Mbaïdoum",
      role: "Diplômée en Soins Infirmiers",
      image: "/images/school-activity-1.jpg",
      quote: "Grâce à la rigueur et aux stages pratiques organisés par l'Institut Providence, j'ai été recrutée dans une clinique de Bangui dès ma fin de formation.",
      rating: 5,
    },
    {
      name: "Michel Kouagou",
      role: "Parent d'élève (Lycée & Maternelle)",
      image: "/images/kids-singing.jpg",
      quote: "Mes enfants fréquentent la section Maternelle et le Lycée à l'annexe de Bimbo. La discipline et le bilinguisme y sont irréprochables.",
      rating: 5,
    },
    {
      name: "Alain Ngbangbo",
      role: "Diplômé en Maintenance et Réseaux",
      image: "/images/students-flags-1.jpg",
      quote: "L'enseignement technique à l'Institut Providence m'a permis de maîtriser le dépannage hardware et la gestion de réseau. Une école d'excellence !",
      rating: 5,
    },
  ];

  return (
    <section id="temoignages" className="mb-12">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
          Réussites & Avis
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
          Témoignages de nos Élèves & Parents
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Découvrez la satisfaction de notre communauté éducative à Bangui et Bimbo.
        </p>
      </div>

      {/* 3 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between relative group"
          >
            <Quote className="w-8 h-8 text-blue-100 absolute top-4 right-4 group-hover:text-blue-200 transition-colors" />

            <div>
              {/* Rating */}
              <div className="flex items-center gap-1 text-brand-gold mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal italic mb-6">
                "{t.quote}"
              </p>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-brand-blue/20">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                <span className="text-[10px] text-slate-500 font-medium block">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
