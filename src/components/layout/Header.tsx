"use client";

import React, { useState } from "react";
import { HEADER_NAV_LINKS } from "@/constants/navigation";
import { Search, Menu, X, UserPlus, Phone } from "lucide-react";
import { Logo } from "./Logo";

interface HeaderProps {
  onOpenAdmissionModal?: () => void;
  onOpenSearchModal?: () => void;
  onOpenContactModal?: () => void;
}

export function Header({ onOpenAdmissionModal, onOpenSearchModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Mobile Logo View (Hidden on LG where Sidebar is persistent) */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Menu Mobile"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <Logo variant="compact" />
        </div>

        {/* Desktop Header Links (Matching im2.png centered navigation) */}
        <nav className="hidden lg:flex items-center gap-8 mx-auto">
          {HEADER_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-700 hover:text-brand-blue transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-200 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Right CTA Actions (Search + S'inscrire button) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSearchModal}
            className="p-2.5 rounded-full text-slate-600 hover:text-brand-blue hover:bg-blue-50 transition-colors"
            title="Rechercher une formation ou actualité"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenAdmissionModal}
            className="px-5 py-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold rounded-lg shadow-md shadow-blue-500/20 hover:shadow-lg transition-all duration-200 flex items-center gap-2 active:scale-95"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>S'inscrire</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg animate-slideDown">
          <div className="flex flex-col space-y-2">
            {HEADER_NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-brand-blue rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenAdmissionModal) onOpenAdmissionModal();
              }}
              className="w-full py-2.5 bg-brand-blue text-white text-xs font-bold rounded-lg shadow flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              S'inscrire maintenant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
