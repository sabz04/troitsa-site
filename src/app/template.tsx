"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { SILK_EASE } from "@/components/Motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: SILK_EASE }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
