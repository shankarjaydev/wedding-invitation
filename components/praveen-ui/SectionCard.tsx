"use client";

import React from "react";
import { motion } from "framer-motion";

export const SectionCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      className={`relative z-30 w-full text-center flex flex-col items-center ${className}`}
    >
      <div className="relative z-10 w-full flex flex-col items-center">{children}</div>
    </motion.section>
  );
};
