import React from "react";

export const GoldDivider: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`mx-auto flex w-full max-w-[280px] items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#cda043]/70 to-[#cda043]" />

      {/* Symmetrical Telugu Kolam (Chukka Muggu) Motif */}
      <span className="flex items-center gap-1.5 text-[#b8860b]">
        <svg
          viewBox="0 0 54 28"
          className="w-12 h-6 stroke-[#b8860b] fill-none"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Symmetrical traditional Muggu curves with center sacred dots */}
          <circle cx="27" cy="14" r="2" className="fill-[#b8860b]" />
          <circle cx="15" cy="14" r="1.5" className="fill-[#b8860b]" />
          <circle cx="39" cy="14" r="1.5" className="fill-[#b8860b]" />
          <path d="M 15 6 Q 27 2 39 6 Q 47 14 39 22 Q 27 26 15 22 Q 7 14 15 6 Z" />
          <path d="M 27 4 Q 37 14 27 24 Q 17 14 27 4 Z" stroke="#e092a4" strokeWidth="1" />
        </svg>
      </span>

      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#cda043]/70 to-[#cda043]" />
    </div>
  );
};
