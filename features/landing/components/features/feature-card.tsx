
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Feature } from "./features-data";
import { FeatureVisual } from "./feature-visual";

type FeatureCardProps = {
  feature: Feature;
};

const themeStyles = {
  light: `
    border-border bg-white/75 text-wine
    hover:bg-white
  `,

  blush: `
    border-white/70 bg-linear-to-br
    from-[#F8E8EB] to-[#EBCBD3]
    text-wine
  `,

  wine: `
    border-white/20 bg-linear-to-br
    from-burgundy to-wine text-white
  `,
};

export function FeatureCard({
  feature,
}: FeatureCardProps) {
  const Icon = feature.icon;
  const isDark = feature.theme === "wine";

  return (
    <article
      className={cn(
        `
          group relative isolate flex min-h-[320px]
          flex-col overflow-hidden rounded-[28px]
          border p-6 shadow-sm transition-all
          duration-500 hover:shadow-xl
          motion-safe:hover:-translate-y-1
          motion-reduce:transition-none
          sm:p-7
        `,
        themeStyles[feature.theme],
        feature.wide && "sm:col-span-2"
      )}
    >
      {isDark && (
        <Image
          src="/images/ribbons/burgundy-wave.webp"
          alt=""
          width={380}
          height={141}
          className="
            pointer-events-none absolute
            -bottom-12 -right-24 -z-10
            w-[360px] -rotate-12 opacity-30
          "
        />
      )}

      <div className="
        relative flex flex-1 flex-col
      ">
        <div
          className={cn(
            `
              mb-5 flex size-12 items-center
              justify-center rounded-2xl
              border transition-transform duration-300
              motion-safe:group-hover:rotate-[-8deg]
              motion-reduce:transition-none
            `,
            isDark
              ? "border-white/20 bg-white/10 text-white"
              : "border-rose/20 bg-white/70 text-burgundy"
          )}
        >
          <Icon size={23} aria-hidden="true" />
        </div>

        <h3 className="
          font-display text-2xl leading-tight
          tracking-tight sm:text-3xl
        ">
          {feature.title}
        </h3>

        <p
          className={cn(
            "mt-3 max-w-sm text-sm leading-relaxed",
            isDark
              ? "text-white/80"
              : "text-wine/75"
          )}
        >
          {feature.description}
        </p>

        <div
          aria-hidden="true"
          className="
            mt-auto flex min-h-32
            flex-col justify-center pt-8
          "
        >
          <FeatureVisual kind={feature.id} />
        </div>
      </div>
    </article>
  );
}
