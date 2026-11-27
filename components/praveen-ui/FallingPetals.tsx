"use client";

import React from "react";
import { motion } from "framer-motion";

export const FallingPetals: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden opacity-85" aria-hidden="true">
      {Array.from({ length: 26 }).map((_, t) => {
        const type = t % 3;
        let bg = "bg-[linear-gradient(135deg,#f8bbd0_0%,#f06292_55%,#ad1457_100%)]"; // Pink Lotus Petal
        let shadow = "shadow-[0_2px_8px_rgba(233,30,99,0.3)]";
        let width = 9 + (t % 4);
        let height = 15 + (t % 5);
        let rounded = "rounded-[80%_20%_80%_20%]";

        if (type === 1) {
          // Fragrant White Jasmine Bud (*Malle Poolu*)
          bg = "bg-[linear-gradient(135deg,#ffffff_0%,#fffde7_60%,#ffe082_100%)]";
          shadow = "shadow-[0_2px_6px_rgba(255,235,59,0.25)]";
          width = 6 + (t % 3);
          height = 9 + (t % 3);
          rounded = "rounded-[50%_50%_70%_70%]";
        } else if (type === 2) {
          // Sacred Golden Turmeric Akshatha Grains
          bg = "bg-[linear-gradient(135deg,#fff9c4_0%,#ffd700_65%,#ffb300_100%)]";
          shadow = "shadow-[0_2px_6px_rgba(255,193,7,0.35)]";
          width = 5 + (t % 2);
          height = 7 + (t % 2);
          rounded = "rounded-full";
        }

        return (
          <motion.span
            key={`lotus-petal-${t}`}
            className={`absolute ${rounded} ${bg} ${shadow}`}
            initial={{
              y: -80,
              x: 0,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: 2200,
              x: t % 2 ? [0, 45, -25, 35] : [0, -42, 22, -32],
              rotate: t % 2 ? 360 : -320,
              opacity: [0, 0.9, 0.75, 0],
            }}
            transition={{
              duration: 15 + (t % 8),
              repeat: Infinity,
              ease: "linear",
              delay: (t * 0.7) % 9,
            }}
            style={{
              left: `${(t * 4.1 + 3) % 94}%`,
              width: `${width}px`,
              height: `${height}px`,
            }}
          />
        );
      })}
    </div>
  );
};
