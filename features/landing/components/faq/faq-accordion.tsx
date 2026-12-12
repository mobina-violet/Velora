
"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { faqs } from "./faq-data";

export function FAQAccordion() {
  const accordionId = useId();

  const [openId, setOpenId] =
    useState<string | null>(faqs[0]?.id ?? null);

  function toggleQuestion(id: string) {
    setOpenId((currentId) =>
      currentId === id ? null : id
    );
  }

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;

        const buttonId =
          `${accordionId}-${faq.id}-button`;

        const panelId =
          `${accordionId}-${faq.id}-panel`;

        return (
          <article
            key={faq.id}
            className={cn(
              `
                rounded-[22px] border
                transition-colors duration-300
                motion-reduce:transition-none
              `,
              isOpen
                ? "border-rose/40 bg-blush/60 shadow-sm"
                : "border-border bg-white hover:bg-blush/20"
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleQuestion(faq.id)}
                className="
                  flex w-full items-center
                  justify-between gap-5
                  rounded-[22px] px-5 py-5
                  text-left text-base
                  font-medium text-wine
                  sm:px-7 sm:py-6
                "
              >
                <span>{faq.question}</span>

                <span
                  className={cn(
                    `
                      flex size-10 shrink-0
                      items-center justify-center
                      rounded-full transition-colors
                      duration-300
                      motion-reduce:transition-none
                    `,
                    isOpen
                      ? "bg-burgundy text-white"
                      : "bg-blush text-burgundy"
                  )}
                >
                  <Plus
                    size={20}
                    aria-hidden="true"
                    className={cn(
                      `
                        transition-transform
                        duration-300
                        motion-reduce:transition-none
                      `,
                      isOpen && "rotate-45"
                    )}
                  />
                </span>
              </button>
            </h3>

            {/* Animated content */}

            <div
              id={panelId}
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              role="region"
              className={cn(
                `
                  grid transition-[grid-template-rows,opacity]
                  duration-300 ease-in-out
                  motion-reduce:transition-none
                `,
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="
                  px-5 pb-6 pr-8
                  text-sm leading-relaxed
                  text-wine/75 sm:px-7
                ">
                  {faq.answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
