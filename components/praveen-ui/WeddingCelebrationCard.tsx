"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { Clock, Calendar, MapPin, UtensilsCrossed } from "lucide-react";

interface CalendarEvent {
  title: string;
  type: "muhurtham" | "dinner";
  start: string;
  end: string;
  description: string;
}

const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    title: "Durga Shankar & Pushpavalli Wedding — Sumuhurtham",
    type: "muhurtham",
    start: "20261112T041000",
    end: "20261112T060000",
    description:
      "Sumuhurtham: On Friday 11th, December 2026 night at 4-10 a.m. (early hrs. of Saturday) Tula Lagnam at J.K. CONVENTION, Velpuru.",
  },
  {
    title: "Durga Shankar & Pushpavalli — Wedding Dinner",
    type: "dinner",
    start: "20261111T193000",
    end: "20261111T220000",
    description: "Wedding Dinner from 7:30 P.M. onwards at J.K. CONVENTION, Velpuru.",
  },
];

    const getGoogleCalendarUrl = (e: CalendarEvent) =>
      `https://calendar.google.com/calendar/render?${new URLSearchParams({
        action: "TEMPLATE",
        text: e.title,
        dates: `${e.start}/${e.end}`,
        ctz: "Asia/Kolkata",
        location: "J.K. CONVENTION, Velpuru",
        details: e.description,
      }).toString()}`;

  export const WeddingCelebrationCard: React.FC = () => {
    return (
      <SectionCard>
            <div className="flex flex-col items-center w-full">
              {/* Saptapadi illustration */}
              <div className="relative mb-6 w-full max-w-[240px] sm:max-w-[300px] mx-auto flex justify-center">
                <div
                  className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background: "radial-gradient(circle, rgba(255,210,80,0.3) 0%, transparent 70%)",
                    filter: "blur(16px)",
                  }}
                />
                <img
                  src="/assets/theme/wedding_saptapadi.png"
                  alt="Sacred wedding vows"
                  className="relative z-10 w-full h-auto object-contain drop-shadow-[0_8px_20px_rgba(122,12,36,0.18)]"
                  draggable={false}
                />
              </div>

                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
                  Sumuhurtham
                </p>

                {/* Date */}
                <h2
                  className="mt-2 text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase tracking-[0.08em] text-[#4e0415] font-cinzel leading-tight"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Friday, 11th December 2026
                </h2>
                <p className="text-[12.5px] sm:text-[14px] text-[#7a4030] italic mt-1">
                  Night at 4-10 a.m. (early hrs. of Saturday) • Tula Lagnam
                </p>

                <GoldDivider className="my-4" />

                    {/* Sumuhurtham badge */}
                    <div
                      className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full mb-1"
                      style={{
                        background: "linear-gradient(135deg, #7a0c24 0%, #4e0415 100%)",
                        border: "1.5px solid #d4a943",
                        boxShadow: "0 4px 16px rgba(122,12,36,0.3), 0 0 8px rgba(212,169,67,0.2)",
                      }}
                    >
                      <Clock size={15} className="text-[#ffe9a0]" />
                      <span className="text-[13px] sm:text-[15px] font-bold tracking-wide text-[#ffe9a0] font-cinzel">
                        Sumuhurtham at 4:10 AM (Tula Lagnam)
                      </span>
                    </div>

                        {/* Details */}
                        <div className="mt-5 space-y-2.5 text-center">
                          <p className="flex items-center justify-center gap-2 text-[14px] sm:text-[15.5px] font-medium text-[#2a0a12]">
                            <UtensilsCrossed size={16} className="text-[#a07820] flex-shrink-0" />
                            <span>Dinner : 7:30 P.M. onwards (Friday, 11th December)</span>
                          </p>
                            <p className="flex items-center justify-center gap-2 text-[14px] sm:text-[15px] font-medium text-[#2a0a12]/85">
                              <MapPin size={16} className="text-[#a07820] flex-shrink-0" />
                              <span>J.K. CONVENTION, Velpuru</span>
                            </p>
                        </div>

                          {/* Invitation body */}
                          <p className="mx-auto mt-5 max-w-xs sm:max-w-sm text-[14px] sm:text-[15.5px] font-medium leading-relaxed text-[#3a1218]">
                            Please join us on Friday, 11th December 2026 night to shower your love and blessings upon{" "}
                            <span className="font-semibold text-[#7a0c24]">Chi. Durga Shankar &amp; Chi.La.Sow. Pushpavalli</span> as they embark on this sacred journey of eternal togetherness.
                          </p>

                            {/* Calendar buttons */}
                            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                              {CALENDAR_EVENTS.map((item) => (
                                <a
                                  key={item.type}
                                  href={getGoogleCalendarUrl(item)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none cursor-pointer"
                                  style={{
                                    background: "linear-gradient(180deg, #fdf8ef 0%, #f3e5c0 100%)",
                                    border: "1.5px solid #d4a943",
                                    color: "#4e0415",
                                    boxShadow: "0 2px 8px rgba(212,169,67,0.2)",
                                  }}
                                >
                                  <Calendar size={14} className="text-[#a07820]" />
                                  <span>Add {item.type === "muhurtham" ? "Muhurtham" : "Dinner"} to Calendar</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        </SectionCard>
                        );
};
