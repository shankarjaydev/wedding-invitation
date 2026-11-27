"use client";

import React, { Suspense } from "react";
import { FallingPetals } from "./FallingPetals";
import { Hero } from "./Hero";
import { MonogramDivider } from "./MonogramDivider";
import { WeddingCelebrationCard } from "./WeddingCelebrationCard";
import { DivineBlessingsCard } from "./DivineBlessingsCard";
import { EventsCard } from "./EventsCard";
import { VenueCard } from "./VenueCard";
import { RSVPActionCard } from "./RSVPActionCard";
import { PersonalizedBanner } from "./PersonalizedBanner";

/** Decorative gold mandala footer ornament replacing the temple arcade image */
const GoldMandalaFooter: React.FC = () => (
  <div className="relative z-30 w-full flex flex-col items-center px-4 mt-8 sm:mt-12 gap-4">
    {/* Horizontal gold rule with centre lotus */}
    <div className="flex w-full max-w-2xl items-center gap-3">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4a943] to-[#d4a943]" />
      <svg viewBox="0 0 80 80" className="w-14 h-14 flex-shrink-0" fill="none">
        {/* Outer ring */}
        <circle cx="40" cy="40" r="37" stroke="#d4a943" strokeWidth="1" opacity="0.5"/>
        <circle cx="40" cy="40" r="30" stroke="#d4a943" strokeWidth="0.8" opacity="0.4"/>
        {/* 8 petals */}
        {[0,45,90,135,180,225,270,315].map((deg) => (
          <ellipse
            key={deg}
            cx="40" cy="40" rx="5" ry="14"
            fill="rgba(212,169,67,0.18)"
            stroke="#d4a943"
            strokeWidth="0.9"
            transform={`rotate(${deg} 40 40)`}
          />
        ))}
        {/* Inner 8 petals */}
        {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((deg) => (
          <ellipse
            key={deg}
            cx="40" cy="40" rx="3" ry="10"
            fill="rgba(212,169,67,0.12)"
            stroke="#d4a943"
            strokeWidth="0.7"
            opacity="0.7"
            transform={`rotate(${deg} 40 40)`}
          />
        ))}
        {/* Centre */}
        <circle cx="40" cy="40" r="7" fill="#d4a943" opacity="0.9"/>
        <circle cx="40" cy="40" r="4" fill="#f0c060"/>
        <circle cx="40" cy="40" r="1.8" fill="#fffdf9"/>
        {/* Cardinal dots */}
        {[0,90,180,270].map((deg) => {
          const x = 40 + Math.cos((deg * Math.PI) / 180) * 22;
          const y = 40 + Math.sin((deg * Math.PI) / 180) * 22;
          return <circle key={deg} cx={x} cy={y} r="2" fill="#d4a943" opacity="0.8"/>;
        })}
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4a943] to-[#d4a943]" />
    </div>

    {/* Kalyana Subham text */}
    <p
      className="text-[28px] sm:text-[34px] text-[#7a0c24] opacity-80"
      style={{ fontFamily: "'Great Vibes', cursive" }}
    >
      శుభకాంక్షలు
    </p>

    {/* Bottom row of small dots / diamond ornaments */}
    <div className="flex items-center gap-2 opacity-60">
      {[...Array(9)].map((_, i) => (
        <span
          key={i}
          className={i === 4 ? "inline-block w-2.5 h-2.5 rotate-45 bg-[#d4a943]" : "inline-block w-1.5 h-1.5 rounded-full bg-[#d4a943]"}
        />
      ))}
    </div>
  </div>
);

export const PraveenUIWedding: React.FC = () => {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden selection:bg-[#d4a943]/30 selection:text-[#4e0415]"
      style={{
        background: "linear-gradient(180deg, #fdf8ef 0%, #f9f0d8 40%, #f3e5c0 75%, #ecdbb0 100%)",
      }}
    >
      {/* Falling petals — full canvas */}
      <FallingPetals />

      <main className="relative z-30 w-full pb-10">
        {/* ── HERO: full-screen ── */}
        <Hero
          brideName="Sri Anusha"
          groomName="Sai Kiran Mohan"
          blessingWord="శుభమస్తు"
        />

        {/* ── CONTENT: single column, all sections one below other ── */}
        <div className="w-full mx-auto max-w-2xl px-4 sm:px-8 md:px-10">

          <MonogramDivider monogram="S & S" />

          <div className="flex flex-col items-stretch gap-10 sm:gap-14 py-6">
            <Suspense fallback={null}>
              <PersonalizedBanner />
            </Suspense>

            <DivineBlessingsCard />

            <MonogramDivider monogram="S & S" />

            <WeddingCelebrationCard />

            <MonogramDivider monogram="S & S" />

            <EventsCard />

            <MonogramDivider monogram="S & S" />

            <VenueCard />

            <MonogramDivider monogram="S & S" />

            <RSVPActionCard />
          </div>
        </div>

        {/* ── FOOTER ORNAMENT (replaces old temple arcade image) ── */}
        <GoldMandalaFooter />

        {/* Footer text */}
        <div className="relative z-30 px-6 pt-5 pb-10 text-center">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-[#7a0c24] font-cinzel font-semibold">
            With Love &amp; Warm Regards
          </p>
          <p
            className="mt-1 text-[22px] sm:text-[26px] text-[#4e0415]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Sai Kiran Mohan &amp; Sri Anusha
          </p>
        </div>
      </main>
    </div>
  );
};
