"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";

export interface DivineBlessingsProps {
  blessingText?: string;
  subText?: string;
}

export const DivineBlessingsCard: React.FC<DivineBlessingsProps> = ({
  blessingText = "With the divine blessings of our families and beloved elders, we cordially request the honour of your gracious presence and blessings as Sai Kiran Mohan and Sri Anusha unite in holy matrimony.",
  subText = "May peace, health, boundless joy, and togetherness eternally grace this union.",
}) => {
  return (
    <SectionCard>
      <div className="text-center flex flex-col items-center w-full max-w-xl mx-auto">
        {/* Sacred Divine Hands Offering Lotus Illustration */}
        <div className="mb-6 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] flex justify-center">
          <img
            src="/assets/theme/divine_hands.png"
            alt="Lord Vishnu's divine hand offering pink lotus to Goddess Lakshmi"
            className="w-full h-auto object-contain drop-shadow-md"
            draggable={false}
          />
        </div>

        {/* Heading */}
        <h2
          className="text-center text-[24px] sm:text-[30px] md:text-[34px] font-bold uppercase leading-tight tracking-[0.14em] text-[#5c1322] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          With Divine Blessings
        </h2>

        {/* Telugu Kolam Flourish Divider */}
        <GoldDivider className="mt-4 mb-4" />

        {/* Description */}
        <p className="mx-auto mt-2 max-w-lg text-[16px] sm:text-[18px] font-medium leading-relaxed text-[#4a1c24]">
          {blessingText}
        </p>

        {/* Subtext */}
        <p className="mx-auto mt-4 max-w-md text-[14px] sm:text-[15.5px] font-medium italic leading-relaxed text-[#8e1d38]">
          {subText}
        </p>
      </div>
    </SectionCard>
  );
};
