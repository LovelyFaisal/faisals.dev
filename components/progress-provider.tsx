"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Thin blue bar at the top while navigating between pages, growing right to left.
// Starts on a click on an internal link and finishes once the new pathname renders.
export default function NavigationProgress() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickle = useRef<ReturnType<typeof setInterval>>(undefined);
  const loading = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element).closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      // same page (or just a #hash on it): no navigation to wait for
      if (url.pathname === location.pathname && url.search === location.search) return;

      loading.current = true;
      clearInterval(trickle.current);
      setVisible(true);
      setProgress(0.15);
      trickle.current = setInterval(() => {
        setProgress((p) => Math.min(p + (0.9 - p) * 0.1, 0.9));
      }, 200);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!loading.current) return;
    loading.current = false;
    clearInterval(trickle.current);
    setProgress(1);
    const hide = setTimeout(() => setVisible(false), 300);
    const reset = setTimeout(() => setProgress(0), 600);
    return () => {
      clearTimeout(hide);
      clearTimeout(reset);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-0.5 bg-primary origin-right transition-[transform,opacity] duration-300 ease-out"
      style={{ transform: `scaleX(${progress})`, opacity: visible ? 1 : 0 }}
    />
  );
}
