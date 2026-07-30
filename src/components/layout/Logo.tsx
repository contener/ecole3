import React from "react";
import { SITE_CONFIG } from "@/constants/site";

interface LogoProps {
  variant?: "default" | "light" | "compact";
  className?: string;
}

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Providence Logo Image Container */}
      <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-white p-0.5 shadow-md border border-slate-200/80 overflow-hidden group hover:scale-105 transition-transform duration-200">
        <img
          src={SITE_CONFIG.logoUrl}
          alt="Institut Providence Bilingue Logo"
          className="w-full h-full object-contain rounded-lg"
        />
      </div>

      {/* Text Branding */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-extrabold text-base sm:text-lg tracking-tight font-heading leading-tight ${
              isLight ? "text-white" : "text-brand-dark"
            }`}
          >
            INSTITUT PROVIDENCE
          </span>
        </div>
        <span
          className={`text-[10px] font-bold tracking-wider uppercase ${
            isLight ? "text-amber-300" : "text-brand-blue"
          }`}
        >
          {SITE_CONFIG.motto}
        </span>
      </div>
    </div>
  );
}
