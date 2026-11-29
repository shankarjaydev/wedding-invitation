"use client";

import React from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { MapPin, Navigation } from "lucide-react";

const MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=16.718067,81.6657127";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.1760181742943!2d81.6657127!3d16.718067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37c9003197c8af%3A0x92a0c93ec682e7ad!2sJ%20K%20convention!5e0!3m2!1sen!2sin!4v1795943663803!5m2!1sen!2sin";

export const VenueCard: React.FC = () => {
  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full">
        <div
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
          style={{
            background: "linear-gradient(135deg, #7a0c24 0%, #4e0415 100%)",
            border: "1.5px solid #d4a943",
            boxShadow: "0 4px 16px rgba(122,12,36,0.3), 0 0 8px rgba(212,169,67,0.2)",
          }}
        >
          <MapPin size={26} className="text-[#ffe9a0]" />
        </div>

        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
          Venue &amp; Location
        </p>

        <h2
          className="mt-1.5 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase leading-tight tracking-[0.12em] text-[#4e0415] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Wedding Venue
        </h2>

        <GoldDivider className="mt-4 mb-5" />

        <div
          className="w-full text-center px-4 py-5 rounded-xl mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
            border: "1px solid rgba(212,169,67,0.35)",
          }}
        >
          <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.32em] text-[#a07820] font-cinzel">
            Velpuru, Tanuku Mandal
          </span>
          <h3
            className="mt-1 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase tracking-[0.08em] text-[#4e0415] font-cinzel leading-tight"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            J.K. CONVENTION
          </h3>
          <p className="mx-auto mt-2 max-w-xs text-[15px] sm:text-[16.5px] font-medium leading-relaxed text-[#2a0a12]">
            Velpuru
          </p>
        </div>

        <a
          href={MAP_DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-8 py-3 text-[12px] font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none cursor-pointer mb-7"
          style={{
            background: "linear-gradient(135deg, #7a0c24 0%, #4e0415 100%)",
            border: "1.5px solid #d4a943",
            color: "#ffe9a0",
            boxShadow: "0 6px 20px rgba(122,12,36,0.35)",
          }}
        >
          <Navigation size={16} />
          <span>Get Directions</span>
        </a>

        <div
          className="relative w-full h-[260px] sm:h-[300px] overflow-hidden rounded-2xl"
          style={{ border: "1.5px solid rgba(212,169,67,0.5)", boxShadow: "0 8px 24px rgba(78,4,21,0.12)" }}
        >
          <iframe
            title="J.K. Convention Velpuru Location"
            src={MAP_EMBED_URL}
            className="h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </SectionCard>
  );
};
