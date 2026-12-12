
import Image from "next/image";

import {
  Sparkles,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { FAQAccordion } from "./faq-accordion";

export function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28 bg-ivory
        py-20 sm:py-28 lg:py-32
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 top-0 -z-10
          size-[500px] rounded-full
          bg-blush/80 blur-3xl
        "
      />

      <Image
        src="/images/flowers/burgundy-branch.webp"
        alt=""
        width={220}
        height={240}
        className="
          pointer-events-none absolute
          -right-16 -top-12 -z-10
          hidden w-72 rotate-[-25deg]
          opacity-30 lg:block
        "
      />

      <div className="
        mx-auto grid max-w-7xl gap-12
        px-6 sm:px-10
        lg:grid-cols-[0.8fr_1.2fr]
        lg:gap-20
      ">
        {/* Editorial heading */}

        <div>
          <div className="lg:sticky lg:top-32">
            <span className="
              mb-6 inline-flex items-center gap-2
              rounded-full border border-rose/30
              bg-blush/60 px-4 py-2
              text-xs font-medium text-burgundy
            ">
              <Sparkles size={14} />
              A little clarity
            </span>

            <h2
              id="faq-heading"
              className="
                font-display
                text-[clamp(2.5rem,5vw,4.5rem)]
                leading-[1.05]
                tracking-[-0.045em] text-wine
              "
            >
              Curiosity is

              <span className="
                block italic text-burgundy
              ">
                a beautiful thing.
              </span>
            </h2>

            <p className="
              mt-6 max-w-md text-base
              leading-relaxed text-muted
            ">
              Every great idea begins with a question.
              Here are a few answers to help you
              get started with Velora.
            </p>

            <div className="
              mt-8 max-w-md rounded-[24px]
              border border-rose/30
              bg-white/70 p-6 shadow-sm
            ">
              <MessageCircle
                size={24}
                className="mb-4 text-burgundy"
                aria-hidden="true"
              />

              <h3 className="
                font-display text-2xl text-wine
              ">
                Learn by creating.
              </h3>

              <p className="
                mt-2 text-sm leading-relaxed
                text-muted
              ">
                The best way to discover Velora
                is to experience it yourself.
              </p>

              <a
                href="#builder"
                className="
                  mt-5 inline-flex items-center
                  gap-2 text-sm font-medium
                  text-burgundy hover:underline
                "
              >
                Explore the playground
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <FAQAccordion />
      </div>
    </section>
  );
}
