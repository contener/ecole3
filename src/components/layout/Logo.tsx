import React from "react";
import { SITE_CONFIG } from "@/constants/site";

interface LogoProps {
  variant?: "default" | "light" | "compact";
  className?: string;
}

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const isCompact = variant === "compact";

  return (
    <div className={`flex items-center gap-2 select-none min-w-0 ${className}`}>
      {/* Official Providence Logo Image Container */}
      <div
        className={`relative flex-shrink-0 flex items-center justify-center rounded-xl bg-white p-0.5 shadow-sm border border-slate-200/80 overflow-hidden ${
          isCompact ? "w-9 h-9" : "w-11 h-11"
        }`}
      >
        <img
          src={SITE_CONFIG.logoUrl}
          alt="Institut Providence Bilingue Logo"
          className="w-full h-full object-contain rounded-lg"
        />
      </div>

      {/* Text Branding */}
      <div className="flex flex-col min-w-0">
        <span
          className={`font-extrabold tracking-tight font-heading leading-tight truncate ${
            isCompact
              ? "text-[11px] xs:text-xs sm:text-sm text-slate-900"
              : isLight
              ? "text-white text-sm sm:text-lg"
              : "text-brand-dark text-sm sm:text-lg"
          }`}
        >
          INSTITUT PROVIDENCE
        </span>

        {!isCompact && (
          <span
            className={`text-[9px] sm:text-[10px] font-bold tracking-wider uppercase truncate ${
              isLight ? "text-amber-300" : "text-brand-blue"
            }`}
          >
            {SITE_CONFIG.motto}
          </span>
        )}
      </div>
    </div>
  );
}
