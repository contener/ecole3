"use client";

import React, { useState } from "react";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
      title: "Salle de cours moderne",
    },
    {
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
      title: "Laboratoire d'Informatique & TP",
    },
    {
      url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
      title: "Travaux de groupe guidés",
    },
    {
      url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop",
      title: "Bâtiment du Campus Akwa",
    },
    {
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
      title: "Cérémonie de remise des diplômes",
    },
  ];

  return (
    <section id="galerie" className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Un aperçu de la vie à l'{SITE_CONFIG.shortName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Découvrez nos infrastructures, l'ambiance des cours et les grands événements.
          </p>
        </div>

        <button
          onClick={() => setSelectedPhoto(galleryImages[0].url)}
          className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-hover flex items-center gap-1 group"
        >
          <span>Voir la galerie complète</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 5 Images Grid Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {galleryImages.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedPhoto(img.url)}
            className="relative h-44 rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover group cursor-pointer"
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors"></div>
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-9 h-9 rounded-full bg-white/90 text-brand-blue flex items-center justify-center shadow-lg">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            <div className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold text-white truncate drop-shadow">
              {img.title}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={selectedPhoto} alt="Aperçu Galerie" className="w-full h-full object-contain max-h-[85vh]" />
          </div>
        </div>
      )}
    </section>
  );
}
