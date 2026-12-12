
"use client";

import { useState } from "react";

import {
  plans,
  type BillingCycle,
} from "./pricing-data";

import { PricingCard } from "./pricing-card";
import { cn } from "@/lib/utils";

const billingOptions = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
] as const;

export function PricingPlans() {
  const [billing, setBilling] =
    useState<BillingCycle>("yearly");

  return (
    <div>
      <div className="
        mb-12 flex flex-col
        items-center gap-4
      ">
        <div
          role="group"
          aria-label="Billing cycle"
          className="
            flex items-center rounded-full
            border border-border
            bg-white p-1.5 shadow-sm
          "
        >
          {billingOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={
                billing === option.value
              }
              onClick={() =>
                setBilling(option.value)
              }
              className={cn(
                `
                  flex items-center gap-2
                  rounded-full px-5 py-3
                  text-sm font-medium
                  transition-colors
                  motion-reduce:transition-none
                `,
                billing === option.value
                  ? "bg-burgundy text-white"
                  : "text-muted hover:text-burgundy"
              )}
            >
              {option.label}

              {option.value === "yearly" && (
                <span className="
                  rounded-full bg-blush px-2
                  py-1 text-[10px] font-semibold
                  text-burgundy
                ">
                  -20%
                </span>
              )}
            </button>
          ))}
        </div>

        <p
          aria-live="polite"
          className="text-xs text-muted"
        >
          {billing === "yearly"
            ? "Save 20% on paid plans with yearly billing."
            : "Flexible monthly billing."}
        </p>
      </div>

      <div className="
        grid items-stretch gap-6
        md:grid-cols-2 lg:grid-cols-3
      ">
        {plans.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            billing={billing}
          />
        ))}
      </div>
    </div>
  );
}
