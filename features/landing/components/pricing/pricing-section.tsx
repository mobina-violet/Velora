
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { PricingPlans } from "./pricing-plans";
import { PricingComparison } from "./pricing-comparison";

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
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
          left-1/2 top-20 -z-10
          h-[650px] w-[80%]
          -translate-x-1/2 rounded-full
          bg-blush/60 blur-3xl
        "
      />

      <Image
        src="/images/ribbons/blush-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -right-20 -top-12 -z-10
          w-[450px] rotate-12 opacity-60
        "
      />

      <Image
        src="/images/flowers/wine-blossom.webp"
        alt=""
        width={300}
        height={300}
        className="
          pointer-events-none absolute
          -bottom-10 -left-20 -z-10
          hidden w-80 rotate-12
          opacity-30 lg:block
        "
      />

      <div className="
        mx-auto max-w-7xl px-5 sm:px-10
      ">
        <div className="
          mx-auto mb-10 max-w-3xl
          text-center
        ">
          <span className="
            mb-6 inline-flex items-center gap-2
            rounded-full border border-rose/30
            bg-blush/50 px-4 py-2
            text-xs font-medium text-burgundy
          ">
            <Sparkles size={14} />
            Made for every ambition
          </span>

          <h2
            id="pricing-heading"
            className="
              font-display
              text-[clamp(2.5rem,5vw,4.5rem)]
              leading-[1.05]
              tracking-[-0.045em] text-wine
            "
          >
            Room to create.

            <span className="
              block italic text-burgundy
            ">
              Freedom to grow.
            </span>
          </h2>

          <p className="
            mx-auto mt-6 max-w-xl
            text-base leading-relaxed text-muted
          ">
            From your very first form to your next
            big idea, discover a plan that grows
            beautifully with you.
          </p>
        </div>

        <PricingPlans />

        <p className="
          mt-6 text-center text-xs text-muted
        ">
          Illustrative pricing. Paid subscriptions
          are not available in this demo.
        </p>

        <PricingComparison />
      </div>
    </section>
  );
}
