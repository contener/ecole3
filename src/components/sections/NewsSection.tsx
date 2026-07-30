"use client";

import React from "react";
import { Article } from "@/types/article";
import { ArrowRight, Calendar } from "lucide-react";

interface NewsSectionProps {
  newsList: Article[];
  onSelectArticle: (article: Article) => void;
}

export function NewsSection({ newsList, onSelectArticle }: NewsSectionProps) {
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "NOUVEAUTÉ":
        return "bg-blue-600 text-white";
      case "ÉVÉNEMENT":
        return "bg-indigo-600 text-white";
      case "RÉSULTAT":
        return "bg-emerald-600 text-white";
      case "SÉMINAIRE":
        return "bg-brand-blue text-white";
      default:
        return "bg-slate-700 text-white";
    }
  };

  const realImages = [
    "/images/students-flags-1.jpg",
    "/images/kids-singing.jpg",
    "/images/students-flags-2.jpg",
    "/images/campus-facade.jpg",
  ];

  return (
    <section id="actualites" className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Actualités & Vie de l'Établissement
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Suivez les temps forts, examens et activités des élèves à Bangui.
          </p>
        </div>

        <button
          onClick={() => {
            if (newsList[0]) onSelectArticle(newsList[0]);
          }}
          className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-hover flex items-center gap-1 group"
        >
          <span>Voir toutes les actualités</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {newsList.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => onSelectArticle(item)}
            className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
          >
            {/* Thumbnail Image */}
            <div className="relative h-40 w-full overflow-hidden bg-slate-100">
              <img
                src={realImages[idx % realImages.length]}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"></div>

              {/* Category Badge Pill */}
              <div className="absolute top-3 left-3">
                <span
                  className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${getCategoryBadgeClass(
                    item.category
                  )}`}
                >
                  {item.category}
                </span>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                {/* Date */}
                <div className="flex items-center gap-1.5 text-slate-400 text-[11px] mb-2 font-medium">
                  <Calendar className="w-3 h-3 text-brand-blue" />
                  <span>{item.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-slate-900 mb-1.5 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4 font-normal">
                  {item.summary}
                </p>
              </div>

              {/* Read more CTA link */}
              <div className="pt-2 flex items-center gap-1 text-xs font-bold text-brand-blue group-hover:translate-x-0.5 transition-transform">
                <span>Lire la suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
