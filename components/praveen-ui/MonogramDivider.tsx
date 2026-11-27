import React from "react";

export const MonogramDivider: React.FC<{ monogram?: string }> = ({ monogram = "S & S" }) => {
  return (
    <div className="relative z-30 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 pt-6 pb-2">
      {/* Traditional Telugu Triangular Chukka Muggu / Kolam (as seen in theme) */}
      <div className="mb-3 flex justify-center text-[#b8860b] opacity-85">
        <svg
          viewBox="0 0 160 85"
          className="w-24 sm:w-28 h-auto stroke-[#b8860b] fill-none"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Dotted geometric grid loops forming sacred Telugu wedding Kolam */}
          <circle cx="80" cy="12" r="2.2" className="fill-[#b8860b]" />
          <circle cx="60" cy="28" r="2" className="fill-[#b8860b]" />
          <circle cx="100" cy="28" r="2" className="fill-[#b8860b]" />
          <circle cx="40" cy="44" r="2" className="fill-[#b8860b]" />
          <circle cx="80" cy="44" r="2" className="fill-[#b8860b]" />
          <circle cx="120" cy="44" r="2" className="fill-[#b8860b]" />
          <circle cx="20" cy="60" r="2" className="fill-[#b8860b]" />
          <circle cx="60" cy="60" r="2" className="fill-[#b8860b]" />
          <circle cx="100" cy="60" r="2" className="fill-[#b8860b]" />
          <circle cx="140" cy="60" r="2" className="fill-[#b8860b]" />

          {/* Interlocking loop curves */}
          <path d="M 80 4 C 95 12, 110 24, 115 36 C 120 48, 105 52, 95 44 C 85 36, 75 36, 65 44 C 55 52, 40 48, 45 36 C 50 24, 65 12, 80 4 Z" />
          <path d="M 80 20 C 105 32, 135 48, 145 64 C 150 74, 135 80, 120 72 C 100 60, 60 60, 40 72 C 25 80, 10 74, 15 64 C 25 48, 55 32, 80 20 Z" />
        </svg>
      </div>

      <div className="flex w-full items-center justify-center gap-3">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#cda043]/70 to-[#cda043]" />
        
        {/* Monogram Seal */}
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#cda043] bg-[radial-gradient(circle_at_35%_35%,#7a182c_0%,#4e0c19_100%)] text-[12px] font-bold tracking-[0.2em] text-[#fff2cc] shadow-md font-cinzel">
          {monogram}
        </span>

        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#cda043]/70 to-[#cda043]" />
      </div>
    </div>
  );
};
