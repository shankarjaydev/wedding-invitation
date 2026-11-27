"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";

export const DivineBlessingsCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="text-center flex flex-col items-center w-full">
        {/* Divine hands illustration */}
        <div className="relative mb-6 w-full max-w-[260px] sm:max-w-[310px] flex justify-center mx-auto">
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(255,210,80,0.35) 0%, rgba(240,160,40,0.15) 50%, transparent 75%)",
              filter: "blur(18px)",
              transform: "scale(1.2)",
            }}
          />
          <img
            src="/assets/theme/divine_hands.png"
            alt="Divine hands offering lotus"
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_8px_20px_rgba(122,12,36,0.2)]"
            draggable={false}
          />
        </div>

        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
          Auspicious Occasion
        </p>

        <h2
          className="mt-1.5 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase leading-tight tracking-[0.12em] text-[#4e0415] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          With Divine Blessings
        </h2>

        <GoldDivider className="mt-4 mb-5" />

        <p className="mx-auto max-w-xs sm:max-w-sm text-[15px] sm:text-[17px] font-medium leading-relaxed text-[#2a0a12]">
          With the divine blessings of our families and beloved elders, we cordially request the honour of your gracious presence and blessings as{" "}
          <span className="font-semibold text-[#7a0c24]">Chi. Durga Shankar</span> and{" "}
          <span className="font-semibold text-[#7a0c24]">Chi.La.Sow. Pushpavalli</span> unite in holy matrimony.
        </p>

        {/* Family details */}
        <div className="mt-5 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Groom's side */}
          <div
            className="px-4 py-4 rounded-xl text-center"
            style={{
              background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
              border: "1px solid rgba(212,169,67,0.3)",
            }}
          >
            <p className="text-[10px] font-cinzel font-semibold uppercase tracking-[0.25em] text-[#a07820] mb-1">Groom's Family</p>
            <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#4e0415]">Yandrapu Harinaryana(Late)</p>
            <p className="text-[13px] sm:text-[14px] text-[#4e0415]">&amp;Smt. Subbalakshmi</p>
            <p className="text-[11px] italic text-[#7a4030] mt-0.5">Rajahmundry, East Godavari(Dist)</p>
          </div>
          {/* Bride's side */}
          <div
            className="px-4 py-4 rounded-xl text-center"
            style={{
              background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
              border: "1px solid rgba(212,169,67,0.3)",
            }}
          >
            <p className="text-[10px] font-cinzel font-semibold uppercase tracking-[0.25em] text-[#a07820] mb-1">Bride's Family</p>
            <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#4e0415]">Sri Polavarapu Srirangarao</p>
            <p className="text-[13px] sm:text-[14px] text-[#4e0415]">&amp; Smt. Subbalakshmi</p>
            <p className="text-[11px] italic text-[#7a4030] mt-0.5">Velpuru, Tanuku Mandal</p>
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-xs text-[13px] sm:text-[14.5px] font-medium italic leading-relaxed text-[#9e1a35]">
          May peace, health, boundless joy, and togetherness eternally grace this union.
        </p>
      </div>
    </SectionCard>
  );
};
