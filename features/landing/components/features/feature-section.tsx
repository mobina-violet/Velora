
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { features } from "./features-data";
import { FeatureCard } from "./feature-card";

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="
        relative isolate scroll-mt-28
        overflow-hidden bg-ivory
        py-20 sm:py-28 lg:py-32
      "
    >
      {/* Background decoration */}

      <div className="
        pointer-events-none absolute
        -right-40 top-0 -z-10
        size-[500px] rounded-full
        bg-blush/70 blur-3xl
      "/>

      <Image
        src="/images/flowers/burgundy-branch.webp"
        alt=""
        width={210}
        height={220}
        className="
          pointer-events-none absolute
          -left-12 top-8 -z-10 hidden
          w-52 rotate-12 opacity-20 lg:block
        "
      />

      <div className="
        mx-auto max-w-7xl px-6 sm:px-10
      ">
        {/* Section heading */}

        <div className="
          mb-12 flex flex-col gap-6
          lg:flex-row lg:items-end
          lg:justify-between
        ">
          <div>
            <div className="
              mb-5 inline-flex items-center gap-2
              rounded-full border border-rose/30
              bg-blush/60 px-4 py-2
              text-xs font-medium text-burgundy
            ">
              <Sparkles size={14} />
              Everything you need
            </div>

            <h2
              id="features-heading"
              className="
                font-display text-[clamp(2.5rem,5vw,4.5rem)]
                leading-[1.05] tracking-[-0.045em]
                text-wine
              "
            >
              Powerful by nature.

              <span className="
                block italic text-burgundy
              ">
                Beautiful by design.
              </span>
            </h2>
          </div>

          <p className="
            max-w-sm text-base leading-relaxed
            text-muted lg:pb-2
          ">
            From the first question to the final insight,
            Velora brings creativity and functionality
            together in one beautiful workspace.
          </p>
        </div>

        {/* Bento Grid */}

        <div className="
          grid grid-cols-1 gap-4
          sm:grid-cols-2
          lg:grid-cols-4
          lg:gap-5
        ">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

        <p className="
          mt-6 text-center text-xs text-muted
        ">
          A preview of the Velora experience.
        </p>
      </div>
    </section>
  );
}
