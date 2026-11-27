"use client";

import React from "react";
import { motion } from "framer-motion";

export const MangoBorder: React.FC<{ side: "left" | "right" }> = ({ side }) => {
  const isLeft = side === "left";

  return (
    <div
      className={`fixed top-0 bottom-0 ${
        isLeft ? "left-0" : "right-0"
      } z-40 h-full w-[45px] xs:w-[60px] sm:w-[95px] md:w-[130px] lg:w-[170px] xl:w-[200px] pointer-events-none select-none overflow-hidden`}
      aria-hidden="true"
    >
      {/* Sticky Antique Carved Wooden Temple Pillar with Banana Leaves Framing the Viewport */}
      <motion.div
        className={`h-full w-full flex ${
          isLeft ? "justify-start" : "justify-end"
        }`}
        initial={{ opacity: 0, x: isLeft ? -25 : 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src={isLeft ? "/assets/theme/pillar_left.png" : "/assets/theme/pillar_right.png"}
          alt={isLeft ? "Left temple pillar with banana leaves" : "Right temple pillar with banana leaves"}
          className={`h-full w-auto max-w-none object-contain ${
            isLeft ? "object-left" : "object-right"
          } drop-shadow-[0_8px_24px_rgba(40,15,5,0.3)]`}
          draggable={false}
        />
      </motion.div>
    </div>
  );
};
