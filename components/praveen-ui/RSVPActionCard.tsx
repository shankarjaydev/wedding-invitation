"use client";

import React, { useState } from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { MessageCircle, Share2, Heart } from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_CONFIRM_URL =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Hi, We are delighted to join the wedding celebration of Chi. Durga Shankar & Chi.La.Sow. Pushpavalli on Friday 11th December 2026 (Sumuhurtham 4:10 AM early hrs. of Saturday, Tula Lagnam) at J.K. CONVENTION, Velpuru!"
  );

const INVITATION_SHARE_TEXT = `🌸 Wedding Invitation 🌸

We solicit your gracious presence with family & friends on the auspicious occasion of the marriage of

💕 Chi. Durga Shankar & Chi.La.Sow. Pushpavalli

📅 On Friday 11th, December 2026 night at 4-10 a.m. (early hrs. of Saturday) Tula Lagnam
🍽️ Dinner : 7:30 P.M. onwards
📍 J.K. CONVENTION, Velpuru

Invited by:
🏠 Smt. Yandarpu Subbalakshmi & Sri Harinarayana (Late)

✨ Tap the link below to open our digital wedding invitation ✨
`;

export const RSVPActionCard: React.FC = () => {
  const [shareFeedback, setShareFeedback] = useState("");

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const fullText = `${INVITATION_SHARE_TEXT}\n${shareUrl}`;
    const shareData = {
      title: "Durga Shankar & Pushpavalli Wedding Invitation",
      text: fullText,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareFeedback("");
        return;
      }
      await navigator.clipboard.writeText(fullText);
      setShareFeedback("Invitation message copied to clipboard!");
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        setShareFeedback("Share from your browser menu");
      }
    }
  };

  return (
    <SectionCard>
      <div className="flex flex-col items-center w-full">
        {/* Seated couple illustration */}
        <div className="relative mb-6 w-full max-w-[240px] sm:max-w-[300px] mx-auto flex justify-center">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(255,210,80,0.3) 0%, transparent 65%)",
              filter: "blur(16px)",
            }}
          />
          <img
            src="/assets/theme/seated_couple.png"
            alt="Bride and groom on royal swing"
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_8px_20px_rgba(122,12,36,0.2)]"
            draggable={false}
          />
        </div>

        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a07820] font-cinzel">
          Your Presence
        </p>

        <h2
          className="mt-1.5 text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase leading-tight tracking-[0.1em] text-[#4e0415] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Grace Us With Your Presence
        </h2>

        <GoldDivider className="mt-4 mb-5" />

        <Heart size={22} className="text-[#9e1a35] mb-3" fill="rgba(158,26,53,0.2)" />

        <p className="mx-auto max-w-xs sm:max-w-sm text-[15px] sm:text-[16.5px] font-medium leading-relaxed text-[#2a0a12]">
          Your gracious presence and heartfelt blessings will make our special day complete and will be cherished for a lifetime.
        </p>

        {/* Invited by section */}
        <div className="mt-5 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <div
            className="px-4 py-4 rounded-xl"
            style={{
              background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
              border: "1px solid rgba(212,169,67,0.3)",
            }}
          >
            <p className="text-[10px] font-cinzel font-semibold uppercase tracking-[0.2em] text-[#a07820] mb-1">Invited by</p>
            <p className="text-[13.5px] font-semibold text-[#4e0415]">Yandrapu Harinaryana(Late)</p>
            <p className="text-[13px] text-[#4e0415]">Smt. Yandrapu Subbalakshmi</p>
          </div>
          <div
            className="px-4 py-4 rounded-xl"
            style={{
              background: "linear-gradient(135deg, rgba(122,12,36,0.07) 0%, rgba(212,169,67,0.08) 100%)",
              border: "1px solid rgba(212,169,67,0.3)",
            }}
          >
            <p className="text-[10px] font-cinzel font-semibold uppercase tracking-[0.2em] text-[#a07820] mb-1">Invited by</p>
            <p className="text-[13.5px] font-semibold text-[#4e0415]">Polavarapu Srirangarao</p>
            <p className="text-[13px] text-[#4e0415]">Smt.Subbalakshmi <span className="italic text-[#7a4030]">(Late)</span></p>
          </div>
        </div>

        {/* Compliments */}
        <p className="mt-4 max-w-xs sm:max-w-sm text-[12px] sm:text-[13px] italic text-[#5a3020] text-center leading-relaxed">
          With best compliments from Sri M. Sriteja–Smt. Kavya, G. Murali–Smt. Nalinikumari &amp; Near and Dear
        </p>

        {/* Action buttons */}
        <div className="mt-7 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center">
          <motion.a
            href={WHATSAPP_CONFIRM_URL}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03, y: -2 }}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-8 py-3 text-[12px] font-bold uppercase tracking-[0.16em] focus:outline-none cursor-pointer transition-all"
            style={{
              background: "linear-gradient(135deg, #25d366 0%, #128c4a 100%)",
              border: "1.5px solid rgba(255,255,255,0.3)",
              color: "#ffffff",
              boxShadow: "0 6px 20px rgba(37,211,102,0.35)",
            }}
          >
            <MessageCircle size={18} />
            <span>Confirm on WhatsApp</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handleShare}
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03, y: -2 }}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[11.5px] font-bold uppercase tracking-[0.16em] focus:outline-none cursor-pointer transition-all"
            style={{
              background: "linear-gradient(180deg, #fdf8ef 0%, #f3e5c0 100%)",
              border: "1.5px solid #d4a943",
              color: "#4e0415",
              boxShadow: "0 4px 14px rgba(212,169,67,0.25)",
            }}
          >
            <Share2 size={16} />
            <span>Share Invitation</span>
          </motion.button>
        </div>

        {shareFeedback && (
          <p className="mt-3.5 text-[13px] font-semibold text-[#7a0c24]">{shareFeedback}</p>
        )}
      </div>
    </SectionCard>
  );
};
