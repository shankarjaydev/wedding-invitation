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

export const PraveenUIWedding: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1c1216] sm:py-6 md:py-8 flex justify-center selection:bg-[#dfb75c]/30 selection:text-[#480d19]">
      {/* Centered Luxury 9:16 South Indian Wedding Portrait Canvas */}
      <div className="relative w-full max-w-[480px] sm:max-w-[500px] md:max-w-[520px] min-h-screen bg-[#faf3ea] shadow-[0_0_80px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Gentle Shower of Soft Pink Lotus Petals, Jasmine Buds & Turmeric Akshatha */}
        <FallingPetals />

        <main className="relative z-30 w-full pb-10">
          {/* Scene 1: Authentic Hero Section with Toran, Namam, Pillars & Golden Tirupati Temple Vimanam */}
          <Hero
            brideName="Sri Anusha"
            groomName="Sai Kiran Mohan"
            subtitle="With the divine blessings of our families, we cordially invite you to celebrate the wedding of"
            blessingWord="శుభమస్తు"
          />

          {/* Traditional Chukka Muggu Kolam Divider */}
          <MonogramDivider monogram="S & S" />

          {/* Main Cardless Wedding Canvas Flow */}
          <div className="relative z-30 mx-auto w-full flex flex-col items-center space-y-16 sm:space-y-24 px-6 xs:px-8 sm:px-10 py-8 sm:py-12">
            {/* Dynamic Personalized Guest Greeting if URL has ?guest=... */}
            <Suspense fallback={null}>
              <PersonalizedBanner />
            </Suspense>

            {/* Scene 2: With Divine Blessings (Lord Vishnu offering lotus to Lakshmi) */}
            <DivineBlessingsCard />

            {/* Symmetrical Telugu Kolam Divider */}
            <MonogramDivider monogram="S & S" />

            {/* Scene 3: Sacred Matrimony (22 November 2026, Saptapadi around Agni) */}
            <WeddingCelebrationCard />

            {/* Symmetrical Telugu Kolam Divider */}
            <MonogramDivider monogram="S & S" />

            {/* Scene 4: Auspicious Wedding Events (Brahma Mudi, Subamuhurtham & Kalyana Vindhu) */}
            <EventsCard />

            {/* Symmetrical Telugu Kolam Divider */}
            <MonogramDivider monogram="S & S" />

            {/* Scene 5: Venue & Navigation (Madhura Banquet Hall, KPHB) */}
            <VenueCard />

            {/* Symmetrical Telugu Kolam Divider */}
            <MonogramDivider monogram="S & S" />

            {/* Scene 6: Grace Us With Your Presence & RSVP (Couple on Golden Royal Swing) */}
            <RSVPActionCard />
          </div>

          {/* Bottom Temple Plinth with Urli & Lotuses */}
          <div className="relative z-30 w-full flex justify-center px-4 mt-6 sm:mt-10">
            <img
              src="/assets/theme/bottom_border.png"
              alt="Bottom temple urli with turmeric and lotuses"
              className="w-full max-w-md h-auto object-contain drop-shadow-md"
              draggable={false}
            />
          </div>

          {/* Footer */}
          <div className="relative z-30 px-6 pt-4 pb-10 text-center">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-[#8e1d38] font-cinzel font-semibold">
              With Love &amp; Warm Regards
            </p>
            <p
              className="mt-1 text-[22px] sm:text-[25px] text-[#6b1526] font-cursive"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Sai Kiran Mohan &amp; Sri Anusha
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};
