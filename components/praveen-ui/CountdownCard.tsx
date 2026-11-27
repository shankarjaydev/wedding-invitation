"use client";

import React, { useState, useEffect } from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { motion } from "framer-motion";

const TARGET_DATE = new Date("2026-12-12T04:10:00+05:30");

function getCountdownUnits() {
  const diff = Math.max(0, TARGET_DATE.getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return [
    { value: String(days), label: "Days" },
    { value: String(hours).padStart(2, "0"), label: "Hours" },
    { value: String(mins).padStart(2, "0"), label: "Mins" },
    { value: String(secs).padStart(2, "0"), label: "Secs" },
  ];
}

export const CountdownCard: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [units, setUnits] = useState([
    { value: "--", label: "Days" },
    { value: "--", label: "Hours" },
    { value: "--", label: "Mins" },
    { value: "--", label: "Secs" },
  ]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setUnits(getCountdownUnits());
      setIsComplete(TARGET_DATE.getTime() - Date.now() <= 0);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SectionCard>
      <div className="relative z-10 flex flex-col items-center w-full">
        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
          Countdown
        </p>

        <h2
          className="mt-1.5 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase leading-tight tracking-[0.12em] text-[#4e0415] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          The Auspicious Day Awaits
        </h2>

        <GoldDivider className="mt-4 mb-5" />

        {mounted && isComplete ? (
          <p className="mx-auto mt-2 max-w-md text-[15px] sm:text-[17px] font-medium leading-relaxed text-[#4e0415]">
            The blessed muhurtham has arrived. Thank you for showering your blessings upon Shankar &amp; Valli.
          </p>
        ) : (
          <>
            <p className="mx-auto max-w-md text-[14.5px] sm:text-[16px] font-medium leading-relaxed text-[#2a0a12]/85">
              Counting down to the sacred hour of <span className="font-semibold text-[#7a0c24]">4:10 AM (Tula Lagnam)</span> on Friday 11th, December 2026 night when two souls unite as one.
            </p>

            <div className="mt-7 grid w-full max-w-lg grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
              {units.map((unit) => (
                <motion.div
                  key={unit.label}
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.12) 100%)",
                    border: "1.5px solid rgba(212,169,67,0.45)",
                    boxShadow: "0 6px 18px rgba(78,4,21,0.08)",
                  }}
                >
                  <span
                    className="block text-[30px] sm:text-[36px] font-bold leading-none tracking-tight text-[#7a0c24] font-cinzel"
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    {unit.value}
                  </span>
                  <span className="mt-2 block text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#a07820] font-cinzel">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </SectionCard>
  );
};
