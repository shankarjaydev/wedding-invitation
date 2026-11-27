"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { Clock, Calendar, MapPin, UtensilsCrossed } from "lucide-react";

interface CalendarEvent {
  title: string;
  type: "muhurtham" | "lunch";
  start: string;
  end: string;
  description: string;
}

const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    title: "Sai Kiran Mohan & Sri Anusha Wedding Muhurtham",
    type: "muhurtham",
    start: "20261122T111700",
    end: "20261122T133000",
    description: "Auspicious wedding ceremony of Sai Kiran Mohan & Sri Anusha at Madhura Banquet Hall, KPHB, Hyderabad.",
  },
  {
    title: "Sai Kiran & Sri Anusha Kalyana Vindhu & Reception",
    type: "lunch",
    start: "20261122T123000",
    end: "20261122T153000",
    description: "Traditional wedding feast & lunch celebrating Sai Kiran Mohan & Sri Anusha.",
  },
];

const getGoogleCalendarUrl = (e: CalendarEvent) => {
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${e.start}/${e.end}`,
    ctz: "Asia/Kolkata",
    location: "Madhura Banquet Hall, Flats 150/151, Vijetha Supermarket, 4th floor, 9th phase, KPHB, Hyderabad",
    details: `${e.description}`,
  }).toString()}`;
};

export const WeddingCelebrationCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full max-w-xl mx-auto">
        {/* Saptapadi / Wedding Sacred Vows Illustration */}
        <div className="mb-6 w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] flex justify-center">
          <img
            src="/assets/theme/wedding_saptapadi.png"
            alt="Bride and groom taking sacred wedding vows around the holy agni"
            className="w-full h-auto object-contain drop-shadow-md"
            draggable={false}
          />
        </div>

        {/* Subtitle */}
        <p className="text-[11.5px] sm:text-[13px] font-semibold uppercase tracking-[0.36em] text-[#8e1d38] font-cinzel">
          Sacred Matrimony
        </p>

        {/* Date */}
        <h2
          className="mt-2 text-[30px] sm:text-[38px] md:text-[44px] font-bold uppercase tracking-[0.06em] text-[#5c1322] font-cinzel leading-tight"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Sunday, 22 November 2026
        </h2>

        {/* Divider */}
        <GoldDivider className="my-4" />

        {/* Muhurtham Time Badge */}
        <div className="mx-auto my-3 inline-flex items-center gap-2.5 rounded-full border border-[#cda043] bg-[radial-gradient(ellipse_at_top,#fffdf7_0%,#fbf2de_100%)] px-6 py-2 shadow-sm">
          <Clock size={16} className="text-[#8e1d38]" />
          <span className="text-[15px] sm:text-[17px] font-bold tracking-wide text-[#8e1d38] font-cinzel">
            Subamuhurtham at 11:17 AM
          </span>
        </div>

        {/* Feast & Venue Info */}
        <div className="mt-4 space-y-2 text-center">
          <p className="flex items-center justify-center gap-2 text-[15px] sm:text-[16.5px] font-medium text-[#4a1c24]">
            <UtensilsCrossed size={17} className="text-[#b8860b]" />
            <span>Kalyana Vindhu / Grand Wedding Feast from 12:30 PM onwards</span>
          </p>

          <p className="flex items-center justify-center gap-2 text-[14.5px] sm:text-[15.5px] font-medium text-[#4a1c24]/90">
            <MapPin size={17} className="text-[#b8860b]" />
            <span>Madhura Banquet Hall, 9th Phase, KPHB, Hyderabad</span>
          </p>
        </div>

        {/* Invitation Text */}
        <p className="mx-auto mt-5 max-w-lg text-[15px] sm:text-[16.5px] font-medium leading-relaxed text-[#5c242e]">
          Please join us on the auspicious morning of Sunday, 22 November to shower your love and blessings upon Sai Kiran Mohan &amp; Sri Anusha as they embark on this sacred journey of eternal togetherness.
        </p>

        {/* Calendar Buttons */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {CALENDAR_EVENTS.map((item) => (
            <a
              key={item.type}
              href={getGoogleCalendarUrl(item)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#cda043] bg-[linear-gradient(180deg,#fffdf9_0%,#f9eed6_100%)] px-6 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5c1322] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8860b] hover:bg-[#fff9ea] focus:outline-none cursor-pointer"
              aria-label={`Add ${item.title} to Google Calendar`}
            >
              <Calendar size={15} className="text-[#b8860b]" />
              <span>Add {item.type === "muhurtham" ? "Muhurtham" : "Lunch"} to Calendar</span>
            </a>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
