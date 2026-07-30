import React from "react";

interface LogoProps {
  variant?: "default" | "light" | "compact";
  className?: string;
}

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Crest Shield Badge */}
      <div className="relative w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue via-blue-700 to-blue-900 shadow-md border border-blue-400/30">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="w-6 h-6 text-brand-gold"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Shield outline */}
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(245, 158, 11, 0.15)" />
          {/* Graduation cap inside shield */}
          <path d="M6 10l6-3 6 3-6 3-6-3z" stroke="#F59E0B" fill="#F59E0B" />
          <path d="M9 11.5v3c0 .8 1.3 1.5 3 1.5s3-.7 3-1.5v-3" stroke="#F59E0B" />
        </svg>
      </div>

      {/* Text Branding */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-black text-xl tracking-tight font-heading leading-tight ${
              isLight ? "text-white" : "text-brand-dark"
            }`}
          >
            GREG SCHOOL
          </span>
        </div>
        <span
          className={`text-[10px] font-semibold tracking-wider uppercase ${
            isLight ? "text-blue-200" : "text-brand-slate"
          }`}
        >
          Excellence • Discipline • Réussite
        </span>
      </div>
    </div>
  );
}
