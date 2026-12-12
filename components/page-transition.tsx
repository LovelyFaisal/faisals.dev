"use client";

import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";

// Fades each page in on navigation. Keyed by pathname so it replays on every route change;
// lives in the layout around the page only, so the header, footer and @modal slot stay still.
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col flex-1"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
