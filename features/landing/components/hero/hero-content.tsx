
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";

import {
  ArrowUpRight,
  Sparkles,
  Play,
  Check,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const benefits = [
  "No code required",
  "Fully customizable",
  "Beautiful by design",
];

export function HeroContent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={containerVariants}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      className="relative z-10"
    >
      <motion.div
        variants={itemVariants}
        className="
          mb-6 inline-flex items-center gap-2
          rounded-full border border-white/80
          bg-white/50 px-4 py-2
          text-xs font-medium text-burgundy
          shadow-sm backdrop-blur-md
        "
      >
        <Sparkles size={14} aria-hidden="true" />

        The creative form experience
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="
          font-display text-[clamp(3rem,5.5vw,5.6rem)]
          leading-[0.98] tracking-[-0.055em]
          text-wine
        "
      >
        <span className="block">
          Not just forms.
        </span>

        <span className="block italic text-burgundy">
          Beautiful
        </span>

        <span className="block">
          experiences.
        </span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="
          mt-7 max-w-md text-base
          leading-relaxed text-wine/75
          sm:text-lg
        "
      >
        Build elegant, interactive forms without code.
        Collect meaningful responses and create
        experiences your audience will love.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <Link
          href="/register"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-linear-to-r from-burgundy to-wine",
            "text-white shadow-lg shadow-burgundy/20"
          )}
        >
          Start building
          <ArrowUpRight size={18} />
        </Link>

        <Link
          href="#builder"
          className={cn(
            buttonVariants({
              variant: "outline",
              size: "lg",
            }),
            "border-burgundy/30 bg-white/30 text-wine"
          )}
        >
          <Play size={16} />

          See it in action
        </Link>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="
          mt-7 flex flex-wrap gap-x-5
          gap-y-2 text-xs text-wine/75
        "
      >
        {benefits.map((benefit) => (
          <span
            key={benefit}
            className="flex items-center gap-1.5"
          >
            <Check
              size={14}
              className="text-burgundy"
              aria-hidden="true"
            />

            {benefit}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
