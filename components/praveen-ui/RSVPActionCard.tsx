"use client";

import React, { useState } from "react";
import { SectionCard } from "./SectionCard";
import { GoldDivider } from "./GoldDivider";
import { MessageCircle, Share2 } from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_CONFIRM_URL =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Hi Sai Kiran & Sri Anusha, We are delighted to join your wedding celebration on 22nd November at Madhura Banquet Hall, KPHB! Looking forward to blessing you both."
  );

const INVITATION_SHARE_TEXT = `🌸 Wedding Invitation 🌸

We cordially invite you and your family to celebrate the wedding of

💕 Sai Kiran Mohan & Sri Anusha

📅 Sunday, 22nd November 2026
🕚 Muhurtham – 11:17 AM
📍 Madhura Banquet Hall, Flats 150/151, Vijetha Supermarket, 4th floor, 9th phase, KPHB, Hyderabad

✨ Tap the link below to open our digital wedding invitation with all event & venue details ✨
`;

export const RSVPActionCard: React.FC = () => {
  const [shareFeedback, setShareFeedback] = useState("");

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const fullText = `${INVITATION_SHARE_TEXT}\n${shareUrl}`;

    const shareData = {
      title: "Sai Kiran Mohan & Sri Anusha Wedding Invitation",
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
      <div className="flex flex-col items-center w-full max-w-xl mx-auto">
        {/* Seated Newlywed Couple on Golden Royal Swing Illustration */}
        <div className="mb-6 w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] flex justify-center">
          <img
            src="/assets/theme/seated_couple.png"
            alt="Bride and groom seated together on royal swing"
            className="w-full h-auto object-contain drop-shadow-md"
            draggable={false}
          />
        </div>

        {/* Heading */}
        <h2
          className="text-center text-[24px] sm:text-[30px] md:text-[34px] font-bold uppercase leading-tight tracking-[0.14em] text-[#5c1322] font-cinzel"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Grace Us With Your Presence
        </h2>

        {/* Divider */}
        <GoldDivider className="mt-4 mb-4" />

        {/* Heartfelt Message */}
        <p className="mx-auto max-w-lg text-[16px] sm:text-[17.5px] font-medium leading-relaxed text-[#4a1c24]">
          Your gracious presence and heartfelt blessings will make our special day complete and will be cherished for a lifetime.
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <motion.a
            href={WHATSAPP_CONFIRM_URL}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#cda043] bg-[linear-gradient(180deg,#7a182c_0%,#4e0c19_100%)] px-8 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#fff2cc] shadow-md transition-all duration-300 hover:bg-[#661223] focus:outline-none cursor-pointer"
            aria-label="Confirm attendance on WhatsApp"
          >
            <MessageCircle size={18} />
            <span>Confirm on WhatsApp</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handleShare}
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#cda043] bg-[linear-gradient(180deg,#fffdf9_0%,#fbf2dd_100%)] px-7 py-3 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5c1322] shadow-sm transition-all duration-300 hover:bg-[#fff9ea] focus:outline-none cursor-pointer"
            aria-label="Share wedding invitation"
          >
            <Share2 size={16} />
            <span>Share Invitation</span>
          </motion.button>
        </div>

        {shareFeedback && (
          <p className="mt-3.5 text-[13px] font-semibold text-[#8e1d38]">
            {shareFeedback}
          </p>
        )}
      </div>
    </SectionCard>
  );
};
