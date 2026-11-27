"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { UtensilsCrossed, Sparkles, Calendar, Clock } from "lucide-react";

const EVENTS = [
  {
    title: "Subamuhurtham",
    date: "Sunday, 22nd November 2026",
    time: "11:17 AM (Auspicious Muhurtham)",
    description: "Sacred Jeelakarra Bellam & Mangalyadharana Ceremony",
    Icon: Sparkles,
  },
  {
    title: "Kalyana Vindhu / Lunch",
    date: "Sunday, 22nd November 2026",
    time: "12:30 PM onwards",
    description: "Traditional South Indian Festive Wedding Feast",
    Icon: UtensilsCrossed,
  },
];

export const EventsCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full max-w-xl mx-auto">
        {/* Brahma Mudi Sacred Knot Illustration */}
        <div className="mb-5 w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] flex justify-center">
          <img
            src="/assets/theme/brahma_mudi.png"
            alt="Brahma Mudi sacred wedding knot joining bride and groom"
            className="w-full h-auto object-contain drop-shadow-md"
            draggable={false}
          />
        </div>

        {/* Heading */}
        <h2
          className="text-center text-[24px] sm:text-[30px] md:text-[34px] font-bold uppercase leading-tight tracking-[0.14em] text-[#5c1322] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Auspicious Events
        </h2>

        {/* Divider */}
        <GoldDivider className="mt-4 mb-6" />

        {/* Events Flowing Directly on Silk Canvas */}
        <div className="w-full space-y-6">
          {EVENTS.map((event, idx) => (
            <div
              key={event.title}
              className="flex flex-col items-center text-center py-4 border-b border-[#cda043]/30 last:border-b-0"
            >
              {/* Event Title */}
              <h3
                className="text-[20px] sm:text-[23px] font-bold uppercase tracking-[0.08em] text-[#5c1322] font-cinzel"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                {event.title}
              </h3>

              {/* Time Pill */}
              <p className="mt-2 inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-bold text-[#8e1d38]">
                <Clock size={15} className="text-[#8e1d38]" />
                <span>{event.time}</span>
              </p>

              {/* Date */}
              <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-medium text-[#4a1c24]/85">
                <Calendar size={14} className="text-[#b8860b]" />
                <span>{event.date}</span>
              </p>

              {/* Ritual Description */}
              <p className="mt-1.5 max-w-md text-[13.5px] sm:text-[14.5px] italic text-[#7a481e] font-serif">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
