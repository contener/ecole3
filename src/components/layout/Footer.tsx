"use client";

import React, { useState } from "react";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/constants/site";
import { Facebook, Instagram, Linkedin, Youtube, Send, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail("");
    }
  };

  return (
    <footer id="footer" className="bg-white border-t border-slate-100 pt-12 pb-8 mt-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4 Columns + Newsletter Grid matching im2.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-100">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-1 space-y-4">
            <Logo />
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-2 pt-1 text-slate-500">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Liens rapides */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li><a href="#hero" className="hover:text-brand-blue transition-colors">Accueil</a></li>
              <li><a href="#why-choose-us" className="hover:text-brand-blue transition-colors">À propos</a></li>
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Formations</a></li>
              <li><a href="#cta-banner" className="hover:text-brand-blue transition-colors">Admissions</a></li>
              <li><a href="#actualites" className="hover:text-brand-blue transition-colors">Actualités</a></li>
              <li><a href="#footer" className="hover:text-brand-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Informations */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Informations
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li><a href="#footer" className="hover:text-brand-blue transition-colors">FAQ</a></li>
              <li><a href="#actualites" className="hover:text-brand-blue transition-colors">Témoignages</a></li>
              <li><a href="#footer" className="hover:text-brand-blue transition-colors">Partenaires</a></li>
              <li><a href="#actualites" className="hover:text-brand-blue transition-colors">Blog</a></li>
              <li><a href="#galerie" className="hover:text-brand-blue transition-colors">Galerie</a></li>
            </ul>
          </div>

          {/* Column 4: Formations */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Formations
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Développement Web</a></li>
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Réseaux & Sécurité</a></li>
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Maintenance Informatique</a></li>
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Marketing Digital</a></li>
              <li><a href="#formations" className="hover:text-brand-blue transition-colors">Bureautique</a></li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-xs text-slate-500 mb-3 font-normal">
              Restez informé de nos actualités et nouveaux programmes.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Merci ! Vous êtes bien abonné.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Votre email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>S'abonner</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar matching im2.png */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2024 Greg School. Tous droits réservés.</p>

          <div className="flex items-center gap-6">
            <a href="#footer" className="hover:text-brand-blue transition-colors">
              Politique de confidentialité
            </a>
            <span>|</span>
            <a href="#footer" className="hover:text-brand-blue transition-colors">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
