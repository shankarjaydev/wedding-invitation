"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface HeroProps {
  brideName?: string;
  groomName?: string;
  subtitle?: string;
  blessingWord?: string;
}

export const Hero: React.FC<HeroProps> = ({
  brideName = "Sri Anusha",
  groomName = "Sai Kiran Mohan",
  blessingWord = "శుభమస్తు",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, -25]);
  const springConfig = { stiffness: 210, damping: 30, mass: 0.18 };
  const smoothY = useSpring(rawY, springConfig);

  const textY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <motion.section
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative z-30 w-full h-[100svh] min-h-[600px] max-h-[960px] flex flex-col justify-between items-center overflow-hidden pt-12 sm:pt-14 md:pt-16 pb-0 select-none"
    >
      {/* Warm Temple Sandalwood Silk Background with Subtle Divine Radiance */}
      <div className="absolute inset-0 bg-[#faf3ea] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,248,235,0.95)_0%,rgba(249,232,216,0.65)_55%,rgba(238,214,192,0.4)_100%)] pointer-events-none" />

      {/* Soft Golden Surya Halo Radiance behind the Vimanam */}
      <div className="absolute left-1/2 bottom-[14%] -translate-x-1/2 h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,215,100,0.32)_0%,rgba(245,170,60,0.12)_45%,transparent_75%)] blur-2xl pointer-events-none" />

      {/* Top Wedding Invitation Content (Safely nestled above the Temple) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-40 mx-auto w-full max-w-2xl px-6 text-center text-[#480d19] flex flex-col items-center shrink-0 pt-1"
      >
        {/* Sacred Tirupati Vaishnavite Emblems: Sanku, Chakra, Namam */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-2 sm:mb-2.5 flex justify-center"
        >
          <img
            src="/assets/theme/sanku_chakra_namam.png"
            alt="Sacred Sanku, Chakra and Tirupati Namam"
            className="h-12 xs:h-14 sm:h-16 md:h-18 w-auto object-contain drop-shadow-[0_4px_10px_rgba(180,80,40,0.2)]"
            draggable={false}
          />
        </motion.div>

        {/* Auspicious Invocation Header */}
        <p className="text-[9px] xs:text-[10px] sm:text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.28em] text-[#6b1526] font-cinzel drop-shadow-sm">
          WITH THE DIVINE BLESSINGS OF OUR FAMILIES
        </p>

        <p className="mt-0.5 xs:mt-1 text-[8px] xs:text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#852a3d]">
          WE CORDIALLY INVITE YOU TO CELEBRATE THE WEDDING OF
        </p>

        {/* Bride / Groom Calligraphy Names in Soft Rose Plum / Crimson */}
        <div className="mt-1.5 xs:mt-2 sm:mt-2.5 flex flex-col items-center">
          <h1
            className="text-[28px] xs:text-[34px] sm:text-[42px] md:text-[48px] font-normal leading-[1.05] text-[#8e1d38] drop-shadow-[0_2px_8px_rgba(142,29,56,0.18)] font-cursive select-none"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            {groomName}
          </h1>

          <div className="my-0.5 flex items-center justify-center gap-2.5 w-24 xs:w-28 sm:w-36 opacity-80">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#b03058] to-[#b03058]" />
            <span
              className="text-[14px] xs:text-[16px] sm:text-[19px] font-cursive italic text-[#8e1d38]"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              &amp;
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#b03058] to-[#b03058]" />
          </div>

          <h2
            className="text-[28px] xs:text-[34px] sm:text-[42px] md:text-[48px] font-normal leading-[1.05] text-[#8e1d38] drop-shadow-[0_2px_8px_rgba(142,29,56,0.18)] font-cursive select-none"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            {brideName}
          </h2>
        </div>

        {/* Auspicious Telugu Blessing Word */}
        <div className="mt-1.5 xs:mt-2 flex items-center justify-center gap-2">
          <span className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#cda043]" />
          <p
            className="text-[16px] xs:text-[18px] sm:text-[20px] font-bold text-[#b8860b] drop-shadow-sm tracking-wider"
            lang="te"
          >
            {blessingWord}
          </p>
          <span className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#cda043]" />
        </div>
      </motion.div>

      {/* Majestic Golden Tirupati Temple Vimanam (Ananda Nilayam Gopuram) - 100% Fully Visible at Bottom */}
      <motion.div
        style={{ y: smoothY }}
        className="relative z-20 w-full mt-auto flex justify-center items-end pointer-events-none select-none will-change-transform transform-gpu pb-0"
      >
        <img
          src="/assets/theme/tirupati_vimanam.png"
          alt="Golden Tirupati Temple Vimanam"
          className="relative z-10 w-auto h-[44svh] sm:h-[48svh] md:h-[50svh] max-h-[500px] object-contain object-bottom drop-shadow-[0_16px_32px_rgba(70,30,10,0.3)] pointer-events-auto"
          draggable={false}
        />
      </motion.div>

      {/* Gentle Scroll Cue at the bottom */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center opacity-65 pointer-events-none">
        <ChevronDown size={18} className="text-[#cda043] animate-bounce" />
      </div>
    </motion.section>
  );
};
