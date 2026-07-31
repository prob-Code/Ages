"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  bgColor?: "white" | "gray";
}

export default function SectionWrapper({
  id,
  children,
  className = "",
  bgColor = "white",
}: SectionWrapperProps) {
  const bgClass = bgColor === "gray" ? "bg-gray-bg" : "bg-white";

  return (
    <section id={id} className={`py-20 md:py-28 ${bgClass} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
        className="max-w-7xl mx-auto px-6"
      >
        {children}
      </motion.div>
    </section>
  );
}
