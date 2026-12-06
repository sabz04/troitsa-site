"use client";

import React from "react";
import { motion } from "framer-motion";
import { SILK_EASE } from "./Motion";

export function TempleEmblem({
  className = "w-28 h-20",
  animateDraw = false,
}: {
  className?: string;
  animateDraw?: boolean;
}) {
  if (!animateDraw) {
    return (
      <svg
        viewBox="0 0 200 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <line x1="12" y1="122" x2="188" y2="122" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 122V90L28 84H56V122" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="20" y1="90" x2="56" y2="90" stroke="currentColor" strokeWidth="1.2" />
        <rect x="30" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <rect x="42" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />

        <path d="M56 122V74L80 62L104 74V122" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="53" y1="74" x2="107" y2="74" stroke="currentColor" strokeWidth="1.2" />
        <path d="M62 74C62 67 70 67 70 74" stroke="currentColor" strokeWidth="1.2" />
        <path d="M90 74C90 67 98 67 98 74" stroke="currentColor" strokeWidth="1.2" />
        <path d="M70 66V50H90V66" stroke="currentColor" strokeWidth="1.4" />
        <path d="M68 50C68 41 75 36 80 28C85 36 92 41 92 50H68Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="80" y1="28" x2="80" y2="13" stroke="currentColor" strokeWidth="1.3" />
        <line x1="75.5" y1="18" x2="84.5" y2="18" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="80" cy="83" r="3.5" fill="currentColor" />
        <rect x="66" y="99" width="5" height="13" rx="2.5" fill="currentColor" />
        <rect x="77.5" y="97" width="5" height="15" rx="2.5" fill="currentColor" />
        <rect x="89" y="99" width="5" height="13" rx="2.5" fill="currentColor" />
        <rect x="78" y="55" width="4" height="8" rx="2" fill="currentColor" />

        <path d="M104 122V92H132V122" stroke="currentColor" strokeWidth="1.4" />
        <path d="M104 92L110 86H132" stroke="currentColor" strokeWidth="1.3" />
        <rect x="112" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <rect x="122" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />

        <path d="M132 122V86H156V122" stroke="currentColor" strokeWidth="1.4" />
        <path d="M136 86V64H152V86" stroke="currentColor" strokeWidth="1.4" />
        <path d="M139 64V48H149V64" stroke="currentColor" strokeWidth="1.4" />
        <path d="M139 48L144 20L149 48" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="144" y1="20" x2="144" y2="7" stroke="currentColor" strokeWidth="1.3" />
        <line x1="140" y1="12" x2="148" y2="12" stroke="currentColor" strokeWidth="1.3" />
        <path d="M141 112V101C141 99 147 99 147 101V112H141Z" fill="currentColor" />
        <path d="M141.5 82V71C141.5 69.5 146.5 69.5 146.5 71V82" stroke="currentColor" strokeWidth="1.2" />
        <path d="M142 61V53C142 52 146 52 146 53V61" stroke="currentColor" strokeWidth="1.2" />

        <path d="M156 122V92H176V122" stroke="currentColor" strokeWidth="1.4" />
        <path d="M156 86L172 86L178 92" stroke="currentColor" strokeWidth="1.3" />
        <rect x="164" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
      </svg>
    );
  }

  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.15, delay, ease: SILK_EASE },
        opacity: { duration: 0.4, delay },
      },
    }),
  };

  const fadeFill = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.65, delay: 0.75, ease: SILK_EASE },
    },
  };

  return (
    <motion.svg
      viewBox="0 0 200 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.line x1="12" y1="122" x2="188" y2="122" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0} />
      <motion.path d="M22 122V90L28 84H56V122" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" variants={draw} custom={0.12} />
      <motion.line x1="20" y1="90" x2="56" y2="90" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.2} />
      <motion.path d="M56 122V74L80 62L104 74V122" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" variants={draw} custom={0.16} />
      <motion.line x1="53" y1="74" x2="107" y2="74" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.24} />
      <motion.path d="M62 74C62 67 70 67 70 74" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.3} />
      <motion.path d="M90 74C90 67 98 67 98 74" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.3} />
      <motion.path d="M70 66V50H90V66" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.32} />
      <motion.path d="M68 50C68 41 75 36 80 28C85 36 92 41 92 50H68Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" variants={draw} custom={0.38} />
      <motion.line x1="80" y1="28" x2="80" y2="13" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.5} />
      <motion.line x1="75.5" y1="18" x2="84.5" y2="18" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.55} />

      <motion.path d="M104 122V92H132V122" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.22} />
      <motion.path d="M104 92L110 86H132" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.28} />

      <motion.path d="M132 122V86H156V122" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.24} />
      <motion.path d="M136 86V64H152V86" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.32} />
      <motion.path d="M139 64V48H149V64" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.38} />
      <motion.path d="M139 48L144 20L149 48" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" variants={draw} custom={0.44} />
      <motion.line x1="144" y1="20" x2="144" y2="7" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.54} />
      <motion.line x1="140" y1="12" x2="148" y2="12" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.58} />
      <motion.path d="M141.5 82V71C141.5 69.5 146.5 69.5 146.5 71V82" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.48} />
      <motion.path d="M142 61V53C142 52 146 52 146 53V61" stroke="currentColor" strokeWidth="1.2" variants={draw} custom={0.5} />

      <motion.path d="M156 122V92H176V122" stroke="currentColor" strokeWidth="1.4" variants={draw} custom={0.3} />
      <motion.path d="M156 86L172 86L178 92" stroke="currentColor" strokeWidth="1.3" variants={draw} custom={0.34} />

      <motion.g variants={fadeFill}>
        <rect x="30" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <rect x="42" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <circle cx="80" cy="83" r="3.5" fill="currentColor" />
        <rect x="66" y="99" width="5" height="13" rx="2.5" fill="currentColor" />
        <rect x="77.5" y="97" width="5" height="15" rx="2.5" fill="currentColor" />
        <rect x="89" y="99" width="5" height="13" rx="2.5" fill="currentColor" />
        <rect x="78" y="55" width="4" height="8" rx="2" fill="currentColor" />
        <rect x="112" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <rect x="122" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
        <path d="M141 112V101C141 99 147 99 147 101V112H141Z" fill="currentColor" />
        <rect x="164" y="102" width="4.5" height="10" rx="2.25" fill="currentColor" />
      </motion.g>
    </motion.svg>
  );
}

export function OrthodoxCrossDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className={`inline-flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden="true"
    >
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: { scaleX: 1, opacity: 1, transition: { duration: 0.75, ease: SILK_EASE } },
        }}
        style={{ transformOrigin: "right center" }}
        className="h-px w-10 bg-gold/60"
      />
      <svg width="16" height="22" viewBox="0 0 16 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.line
          x1="8" y1="1" x2="8" y2="21" stroke="currentColor" strokeWidth="1.2"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.7, delay: 0.15, ease: SILK_EASE } } }}
        />
        <motion.line
          x1="5" y1="4.5" x2="11" y2="4.5" stroke="currentColor" strokeWidth="1.2"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.45, delay: 0.35, ease: SILK_EASE } } }}
        />
        <motion.line
          x1="2.5" y1="8.5" x2="13.5" y2="8.5" stroke="currentColor" strokeWidth="1.2"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.5, delay: 0.4, ease: SILK_EASE } } }}
        />
        <motion.line
          x1="4.5" y1="16.5" x2="11.5" y2="14.5" stroke="currentColor" strokeWidth="1.2"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.45, delay: 0.5, ease: SILK_EASE } } }}
        />
      </svg>
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: { scaleX: 1, opacity: 1, transition: { duration: 0.75, ease: SILK_EASE } },
        }}
        style={{ transformOrigin: "left center" }}
        className="h-px w-10 bg-gold/60"
      />
    </motion.div>
  );
}
