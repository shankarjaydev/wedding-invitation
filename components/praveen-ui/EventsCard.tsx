"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { Clock, Calendar, UtensilsCrossed, Sparkles } from "lucide-react";

const EVENTS = [
  {
    title: "Sumuhurtham",
    date: "Friday 11th, December 2026 night",
    time: "4:10 AM (early hrs. of Saturday)",
    sub: "Tula Lagnam — Auspicious Wedding Ceremony",
    description: "Sacred Jeelakarra Bellam & Mangalyadharana Ceremony",
    Icon: Sparkles,
  },
  {
    title: "Dinner",
    date: "Friday, 11th December 2026",
    time: "7:30 PM onwards",
    sub: "Wedding Reception Feast",
    description: "Grand Wedding Dinner Celebration",
    Icon: UtensilsCrossed,
  },
];

export const EventsCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full">
        {/* Brahma Mudi */}
        <div className="relative mb-5 w-full max-w-[220px] sm:max-w-[280px] mx-auto flex justify-center">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(255,210,80,0.28) 0%, transparent 65%)",
              filter: "blur(14px)",
            }}
          />
          <img
            src="/assets/theme/brahma_mudi.png"
            alt="Brahma Mudi sacred knot"
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_8px_20px_rgba(122,12,36,0.2)]"
            draggable={false}
          />
        </div>

        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
          Wedding Programme
        </p>

        <h2
          className="mt-1.5 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase leading-tight tracking-[0.12em] text-[#4e0415] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Auspicious Events
        </h2>

        <GoldDivider className="mt-4 mb-7" />

        <div className="w-full space-y-5">
          {EVENTS.map((event) => (
            <div
              key={event.title}
              className="relative flex flex-col items-center text-center px-5 py-5 rounded-xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
                border: "1px solid rgba(212,169,67,0.35)",
                boxShadow: "0 2px 12px rgba(78,4,21,0.08)",
              }}
            >
              <div
                className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                style={{ background: "linear-gradient(180deg, #d4a943 0%, #7a0c24 100%)" }}
              />
              <div
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-full"
                style={{
                  background: "linear-gradient(135deg, #7a0c24 0%, #4e0415 100%)",
                  border: "1.5px solid #d4a943",
                  boxShadow: "0 0 10px rgba(212,169,67,0.25)",
                }}
              >
                <event.Icon size={18} className="text-[#ffe9a0]" />
              </div>

              <h3
                className="text-[18px] sm:text-[21px] font-bold uppercase tracking-[0.1em] text-[#4e0415] font-cinzel"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                {event.title}
              </h3>

              <p className="mt-1 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-[#a07820]">
                {event.sub}
              </p>

              <div className="mt-2.5 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4">
                <span className="inline-flex items-center gap-1.5 text-[14px] sm:text-[15.5px] font-bold text-[#7a0c24]">
                  <Clock size={14} />
                  {event.time}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-[#2a0a12]/75">
                  <Calendar size={13} className="text-[#a07820]" />
                  {event.date}
                </span>
              </div>

              <p className="mt-2 text-[13px] sm:text-[14px] italic text-[#5a3020]/80 font-serif">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
