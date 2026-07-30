"use client";

import React, { useState } from "react";
import { Logo } from "./Logo";
import { SIDEBAR_NAV_ITEMS } from "@/constants/navigation";
import { SITE_CONFIG } from "@/constants/site";
import {
  Home,
  Info,
  GraduationCap,
  FileCheck,
  Users,
  Image as ImageIcon,
  Newspaper,
  MessageSquare,
  Building2,
  BookOpen,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  ChevronRight,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

// Map string icon names to Lucide components
const iconMap: Record<string, React.ElementType> = {
  Home,
  Info,
  GraduationCap,
  FileCheck,
  Users,
  Image: ImageIcon,
  Newspaper,
  MessageSquare,
  Building2,
  BookOpen,
  HelpCircle,
  Mail,
};

interface SidebarProps {
  onOpenContactModal?: () => void;
  onSelectOption?: (title: string, description: string) => void;
}

export function Sidebar({ onOpenContactModal, onSelectOption }: SidebarProps) {
  // State to track active primary button and expanded menu options (Step 2 feature)
  const [activeItemId, setActiveItemId] = useState<string>("accueil");
  const [expandedItemIds, setExpandedItemIds] = useState<Record<string, boolean>>({
    accueil: false,
    formations: true, // open by default for rich visual showcase
  });

  const toggleExpand = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedItemIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleItemClick = (itemId: string, href: string) => {
    setActiveItemId(itemId);
    // Smooth scroll to section if hash link
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleOptionClick = (optionLabel: string, optionDesc: string, href: string) => {
    if (onSelectOption) {
      onSelectOption(optionLabel, optionDesc);
    }
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-full overflow-y-auto shadow-sidebar select-none transition-all duration-300">
      {/* Header Logo */}
      <div className="p-5 border-b border-slate-100">
        <Logo />
      </div>

      {/* Primary Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {SIDEBAR_NAV_ITEMS.map((item) => {
          const IconComponent = iconMap[item.iconName] || Info;
          const isActive = activeItemId === item.id;
          const isExpanded = !!expandedItemIds[item.id];
          const hasOptions = item.options && item.options.length > 0;

          return (
            <div key={item.id} className="rounded-xl overflow-hidden transition-all duration-200">
              {/* Main Button */}
              <button
                onClick={() => {
                  handleItemClick(item.id, item.href);
                  if (hasOptions) {
                    setExpandedItemIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                  }
                }}
                className={`w-[#95%] mx-auto flex items-center justify-between px-3.5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 group ${
                  isActive
                    ? "bg-brand-blue text-white shadow-md shadow-blue-500/25"
                    : "text-slate-600 hover:bg-blue-50 hover:text-brand-blue"
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive ? "text-white" : "text-slate-400 group-hover:text-brand-blue"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? "bg-brand-gold text-slate-900"
                          : "bg-amber-100 text-amber-800 group-hover:bg-brand-gold group-hover:text-slate-900"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {hasOptions && (
                    <span
                      onClick={(e) => toggleExpand(item.id, e)}
                      className={`p-1 rounded-md transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      } ${isActive ? "text-white/80 hover:text-white" : "text-slate-400 hover:text-slate-600"}`}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </button>

              {/* Step 2: Unfolding Sub-menu Options */}
              {hasOptions && isExpanded && (
                <div className="mt-1 ml-4 pl-3 border-l-2 border-blue-100 space-y-1 py-1 animate-fadeIn">
                  {item.options?.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleOptionClick(opt.label, opt.description || "", opt.href)}
                      className="w-full text-left px-3 py-1.5 rounded-md text-xs text-slate-600 hover:text-brand-blue hover:bg-blue-50/80 transition-colors flex flex-col group/opt"
                    >
                      <span className="font-semibold group-hover/opt:translate-x-0.5 transition-transform duration-150 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
                        {opt.label}
                      </span>
                      {opt.description && (
                        <span className="text-[10px] text-slate-400 font-normal truncate mt-0.5">
                          {opt.description}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Informations de contact Card (Matching im2.png exact design) */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/60 m-3 rounded-2xl">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
          Informations de contact
        </h4>

        <div className="space-y-2.5 text-xs text-slate-600">
          <a
            href={`tel:${SITE_CONFIG.contact.phoneClean}`}
            className="flex items-center gap-2.5 hover:text-brand-blue transition-colors group"
          >
            <div className="w-6 h-6 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
            </div>
            <span className="font-medium text-[11px]">{SITE_CONFIG.contact.phone}</span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="flex items-center gap-2.5 hover:text-brand-blue transition-colors group"
          >
            <div className="w-6 h-6 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors">
              <Mail className="w-3 h-3" />
            </div>
            <span className="font-medium text-[11px] truncate">{SITE_CONFIG.contact.email}</span>
          </a>

          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
              <MapPin className="w-3 h-3" />
            </div>
            <span className="text-[11px] text-slate-600 leading-tight">{SITE_CONFIG.contact.address}</span>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock className="w-3 h-3" />
            </div>
            <span className="text-[10px] text-slate-500 leading-tight">{SITE_CONFIG.contact.hoursShort}</span>
          </div>
        </div>

        {/* CTA "Nous écrire" Button */}
        <button
          onClick={onOpenContactModal}
          className="w-full mt-3.5 py-2 px-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2 active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Nous écrire</span>
        </button>

        {/* Social Icons */}
        <div className="mt-4 pt-3 border-t border-slate-200/60">
          <span className="text-[10px] font-semibold text-slate-400 block mb-2">Suivez-nous</span>
          <div className="flex items-center gap-2 text-slate-500">
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:text-brand-blue hover:border-brand-blue hover:bg-blue-50 transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
