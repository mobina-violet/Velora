
"use client";

import { useState } from "react";

import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(
    scrollY,
    "change",
    (latest) => {
      setVisible(latest > 400);
    }
  );

  if (!visible) return null;

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="
        fixed bottom-6 right-6 z-40
        flex size-14 flex-col
        items-center justify-center gap-1
        overflow-hidden rounded-full
        border border-white/60
        bg-white/90 text-burgundy
        shadow-xl shadow-burgundy/15
        backdrop-blur-xl
        transition-colors hover:bg-blush
        motion-reduce:transition-none
        sm:bottom-8 sm:right-8
      "
    >
      <ArrowUp size={21} aria-hidden="true" />

      <span
        aria-hidden="true"
        className="
          relative h-1 w-7 overflow-hidden
          rounded-full bg-blush
        "
      >
        <motion.span
          style={{ scaleX: scrollYProgress }}
          className="
            absolute inset-0 block
            origin-left rounded-full bg-burgundy
          "
        />
      </span>
    </a>
  );
}
