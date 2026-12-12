"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ReadingProgress({ ltr }: { ltr?: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      style={{ scaleX }}
      className={`fixed top-0 inset-x-0 h-0.5 bg-primary z-50 ${
        ltr ? "origin-left" : "origin-right"
      }`}
    />
  );
}
