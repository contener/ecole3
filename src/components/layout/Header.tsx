"use client";

import React, { useState } from "react";
import { HEADER_NAV_LINKS } from "@/constants/navigation";
import { Search, Menu, X, UserPlus, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Sidebar } from "./Sidebar";

interface HeaderProps {
  onOpenAdmissionModal?: () => void;
  onOpenSearchModal?: () => void;
  onOpenContactModal?: () => void;
}

export function Header({
  onOpenAdmissionModal,
  onOpenSearchModal,
  onOpenContactModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Left Side: Hamburger (Mobile) + Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 sm:p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none lg:hidden flex-shrink-0"
              aria-label="Menu Mobile"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <Logo variant="compact" className="truncate" />
          </div>

          {/* Center Links (Desktop ≥ lg) */}
          <nav className="hidden lg:flex items-center gap-6 mx-auto">
            {HEADER_NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm font-bold text-slate-700 hover:text-brand-blue transition-colors py-1 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Actions: Search + S'inscrire CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              onClick={onOpenSearchModal}
              className="p-2 rounded-full text-slate-600 hover:text-brand-blue hover:bg-blue-50 transition-colors"
              title="Rechercher"
            >
              <Search className="w-4 h-4 sm:w-4 sm:h-4" />
            </button>

            <button
              onClick={onOpenAdmissionModal}
              className="px-3 sm:px-4 py-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-[11px] sm:text-xs font-extrabold rounded-lg shadow-sm transition-all duration-200 flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>S'inscrire</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full Mobile Sliding Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs animate-fadeIn"
          ></div>

          {/* Drawer Sidebar Container */}
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-slideDown">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors z-20"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-full overflow-y-auto">
              <Sidebar
                onOpenContactModal={() => {
                  setMobileMenuOpen(false);
                  if (onOpenContactModal) onOpenContactModal();
                }}
                onSelectOption={(title, desc) => {
                  setMobileMenuOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
