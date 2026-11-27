"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { MapPin, Navigation } from "lucide-react";

const MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Madhura+Banquet+Hall+Flats+150+151+Vijetha+Supermarket+4th+floor+9th+phase+KPHB+Hyderabad";
const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Vijetha+Supermarket+KPHB+9th+phase+Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed";

export const VenueCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full max-w-xl mx-auto">
        {/* Top Icon Medallion */}
        <div className="mx-auto mb-3 flex h-13 w-13 items-center justify-center rounded-full border border-[#cda043] bg-[radial-gradient(circle_at_35%_35%,#fffdf9_0%,#f5e8c4_100%)] text-[#b8860b] shadow-sm">
          <MapPin size={24} className="text-[#8e1d38]" />
        </div>

        {/* Heading */}
        <h2
          className="text-center text-[24px] sm:text-[30px] md:text-[34px] font-bold uppercase leading-tight tracking-[0.14em] text-[#5c1322] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Wedding Venue
        </h2>

        {/* Divider */}
        <GoldDivider className="mt-4 mb-5" />

        {/* Venue Information */}
        <div className="text-center space-y-2">
          <span className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.32em] text-[#966f22] font-cinzel">
            KPHB, Hyderabad
          </span>

          <h3
            className="text-[26px] sm:text-[32px] md:text-[36px] font-bold uppercase tracking-[0.08em] text-[#5c1322] font-cinzel leading-tight"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Madhura Banquet Hall
          </h3>

          <p className="mx-auto max-w-md text-[16px] sm:text-[17px] font-medium leading-relaxed text-[#4a101b]">
            Flats 150/151, Vijetha Supermarket, 4th floor, 9th phase, KPHB, Hyderabad.
          </p>

          <p className="mx-auto max-w-md text-[13.5px] sm:text-[14.5px] italic text-[#681d2c]/85">
            Landmark: Above Vijetha Supermarket (4th Floor) • Elevator lift &amp; parking available.
          </p>
        </div>

        {/* Directions Button */}
        <div className="mt-6 mb-8">
          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#cda043] bg-[linear-gradient(180deg,#7a182c_0%,#4e0c19_100%)] px-8 py-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#ffebad] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#661223] focus:outline-none cursor-pointer"
            aria-label="Get directions to Madhura Banquet Hall"
          >
            <Navigation size={16} />
            <span>Get Directions</span>
          </a>
        </div>

        {/* Embedded Interactive Map */}
        <div className="relative w-full h-[260px] sm:h-[300px] overflow-hidden rounded-[18px] border border-[#cda043]/60 shadow-[0_8px_24px_rgba(77,20,30,.1)]">
          <iframe
            title="Madhura Banquet Hall KPHB Location"
            src={MAP_EMBED_URL}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </SectionCard>
  );
};
