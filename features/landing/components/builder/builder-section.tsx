
import Image from "next/image";

import {
  Sparkles,
  MousePointer2,
  Palette,
  Zap,
} from "lucide-react";

import { BuilderDemo } from "./builder-demo";

const benefits = [
  {
    icon: MousePointer2,
    label: "Drag & drop",
  },
  {
    icon: Palette,
    label: "Personalized themes",
  },
  {
    icon: Zap,
    label: "Instant preview",
  },
];

export function BuilderSection() {
  return (
    <section
      id="builder"
      aria-labelledby="builder-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28 bg-linear-to-br
        from-[#FFF8F6] via-[#F4DCE0] to-[#E8BCC7]
        py-20 sm:py-28 lg:py-32
      "
    >
      <Image
        src="/images/ribbons/blush-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -right-24 -top-12 -z-10
          w-[500px] rotate-12 opacity-70
        "
      />

      <Image
        src="/images/flowers/burgundy-lily.webp"
        alt=""
        width={300}
        height={220}
        className="
          pointer-events-none absolute
          -bottom-20 -left-20 -z-10
          hidden w-80 rotate-12 opacity-40
          lg:block
        "
      />

      <div className="
        mx-auto max-w-7xl px-5 sm:px-10
      ">
        <div className="
          mx-auto mb-12 max-w-3xl text-center
        ">
          <span className="
            mb-6 inline-flex items-center gap-2
            rounded-full border border-white/80
            bg-white/50 px-4 py-2
            text-xs font-medium text-burgundy
            shadow-sm
          ">
            <Sparkles size={14} />
            The Velora playground
          </span>

          <h2
            id="builder-heading"
            className="
              font-display
              text-[clamp(2.5rem,5vw,4.5rem)]
              leading-[1.05]
              tracking-[-0.045em] text-wine
            "
          >
            Don't just imagine it.

            <span className="
              block italic text-burgundy
            ">
              Create it.
            </span>
          </h2>

          <p className="
            mx-auto mt-6 max-w-xl
            text-base leading-relaxed text-wine/75
          ">
            Experience the freedom of building your
            own forms. Add elements, rearrange fields
            and make every detail yours.
          </p>

          <div className="
            mt-7 flex flex-wrap justify-center
            gap-3 sm:gap-5
          ">
            {benefits.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="
                  flex items-center gap-2
                  text-xs font-medium text-wine
                "
              >
                <Icon
                  size={16}
                  className="text-burgundy"
                />

                {label}
              </div>
            ))}
          </div>
        </div>

        <BuilderDemo />

        <p className="
          mt-6 text-center text-xs text-wine/70
        ">
          A little creativity goes a long way.
          No account required.
        </p>
      </div>
    </section>
  );
}
