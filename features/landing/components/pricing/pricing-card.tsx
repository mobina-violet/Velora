
"use client";

import Link from "next/link";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Check,
  ArrowUpRight,
  Sparkles,
  Flower2,
  Layers3,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import {
  getPlanPrice,
  formatPrice,
  type PricingPlan,
  type BillingCycle,
} from "./pricing-data";

type PricingCardProps = {
  plan: PricingPlan;
  billing: BillingCycle;
};

const planIcons = {
  essential: Flower2,
  studio: Sparkles,
  team: Layers3,
};

export function PricingCard({
  plan,
  billing,
}: PricingCardProps) {
  const reduceMotion = useReducedMotion();

  const price = getPlanPrice(plan, billing);
  const isHighlighted = plan.highlighted;
  const isFree = price === 0;

  const Icon =
    planIcons[plan.id as keyof typeof planIcons]
    ?? Flower2;

  return (
    <article
      className={cn(
        `
          relative isolate flex h-full min-w-0
          flex-col overflow-hidden rounded-[32px]
          border p-7 shadow-sm sm:p-8
        `,
        isHighlighted
          ? "border-burgundy bg-linear-to-br from-burgundy to-wine text-white shadow-xl"
          : "border-border bg-white text-wine"
      )}
    >
      {isHighlighted && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-20 -top-20 -z-10
            size-64 rounded-full
            bg-rose/25 blur-3xl
          "
        />
      )}

      <div className="
        mb-7 flex items-center
        justify-between gap-3
      ">
        <div
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl",
            isHighlighted
              ? "bg-white/15 text-white"
              : "bg-blush text-burgundy"
          )}
        >
          <Icon size={23} aria-hidden="true" />
        </div>

        {isHighlighted && (
          <span className="
            rounded-full border border-white/20
            bg-white/10 px-3 py-1.5
            text-xs font-medium text-white
          ">
            Most popular
          </span>
        )}
      </div>

      <h3 className="font-display text-3xl">
        {plan.name}
      </h3>

      <p
        className={cn(
          "mt-3 text-sm leading-relaxed",
          isHighlighted
            ? "text-white/75"
            : "text-muted"
        )}
      >
        {plan.description}
      </p>

      {/* Animated price */}

      <div className="mt-8">
        <div className="
          flex min-h-16 items-end gap-2
        ">
          <div className="relative overflow-hidden">
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.span
                key={price}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -12 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                }}
                className="
                  block font-display text-6xl
                  leading-none tracking-tight
                  tabular-nums
                "
              >
                {formatPrice(price)}
              </motion.span>
            </AnimatePresence>
          </div>

          <span
            className={cn(
              "pb-1 text-sm",
              isHighlighted
                ? "text-white/70"
                : "text-muted"
            )}
          >
            / month
          </span>
        </div>

        <p
          className={cn(
            "mt-3 min-h-5 text-xs",
            isHighlighted
              ? "text-white/70"
              : "text-muted"
          )}
        >
          {isFree
            ? "Free forever"
            : billing === "yearly"
              ? `${formatPrice(price * 12)} billed yearly`
              : "Billed monthly"}
        </p>
      </div>

      {/* CTA */}

      <Link
        href="#builder"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-7 w-full",
          isHighlighted
            ? "bg-white text-burgundy hover:bg-blush"
            : "bg-burgundy text-white hover:bg-wine"
        )}
      >
        {plan.cta}
        <ArrowUpRight size={17} />
      </Link>

      {/* Features */}

      <div
        className={cn(
          "mt-8 border-t pt-7",
          isHighlighted
            ? "border-white/15"
            : "border-border"
        )}
      >
        <p className="mb-5 text-sm font-semibold">
          What&apos;s included
        </p>

        <ul className="space-y-4">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm"
            >
              <Check
                size={17}
                aria-hidden="true"
                className={cn(
                  "mt-0.5 shrink-0",
                  isHighlighted
                    ? "text-blush"
                    : "text-burgundy"
                )}
              />

              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
