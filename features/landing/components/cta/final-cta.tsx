
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-ivory px-4 pb-16 sm:px-8"
    >
      <div className="
        relative isolate mx-auto max-w-7xl
        overflow-hidden rounded-[36px]
        bg-wine px-6 py-24 text-center
        shadow-2xl shadow-burgundy/20
        sm:rounded-[48px] sm:px-12
        lg:py-32
      ">
        {/* Background texture */}

        <Image
          src="/images/backgrounds/wine-silk.webp"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="-z-20 object-cover opacity-35"
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            bg-linear-to-br from-wine/80
            via-burgundy/50 to-wine/80
          "
        />

        {/* Silk ribbons */}

        <Image
          src="/images/ribbons/blush-wave.webp"
          alt=""
          width={380}
          height={141}
          className="
            pointer-events-none absolute
            -left-32 -top-10 -z-10
            w-[400px] -rotate-45
            opacity-60 lg:w-[550px]
          "
        />

        <Image
          src="/images/ribbons/burgundy-loop.webp"
          alt=""
          width={400}
          height={300}
          className="
            pointer-events-none absolute
            -bottom-24 -right-24 -z-10
            w-[350px] rotate-12
            opacity-70 lg:w-[500px]
          "
        />

        {/* Floral decoration */}

        <Image
          src="/images/flowers/blush-lily.webp"
          alt=""
          width={221}
          height={211}
          className="
            pointer-events-none absolute
            -bottom-20 -left-16 -z-10
            hidden w-80 rotate-12
            opacity-60 lg:block
          "
        />

        <Image
          src="/images/flowers/ivory-blossom.webp"
          alt=""
          width={300}
          height={300}
          className="
            pointer-events-none absolute
            -right-20 -top-20 -z-10
            hidden w-80 rotate-[-20deg]
            opacity-50 lg:block
          "
        />

        {/* Main content */}

        <div className="relative mx-auto max-w-3xl">
          <span className="
            mb-7 inline-flex items-center gap-2
            rounded-full border border-white/20
            bg-white/10 px-4 py-2
            text-xs font-medium text-blush
            backdrop-blur-md
          ">
            <Sparkles size={15} />
            Your next beautiful idea
          </span>

          <h2
            id="final-cta-heading"
            className="
              font-display
              text-[clamp(3rem,6vw,5.5rem)]
              leading-[1.03]
              tracking-[-0.05em] text-white
            "
          >
            Let&apos;s create

            <span className="
              block italic text-blush
            ">
              something beautiful.
            </span>
          </h2>

          <p className="
            mx-auto mt-7 max-w-xl
            text-base leading-relaxed
            text-white/80 sm:text-lg
          ">
            Because every question deserves
            a little creativity, and every idea
            deserves a beautiful beginning.
          </p>

          <div className="
            mt-10 flex flex-wrap
            justify-center gap-3
          ">
            <Link
              href="#builder"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-ivory text-wine hover:bg-blush",
                "shadow-lg shadow-black/10"
              )}
            >
              Start creating
              <ArrowUpRight size={19} />
            </Link>

            <Link
              href="#templates"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                }),
                "border-white/30 bg-white/5 text-white",
                "hover:bg-white/15"
              )}
            >
              Explore templates
            </Link>
          </div>

          <p className="
            mt-6 text-xs tracking-wide
            text-white/70
          ">
            No code. No account required for the demo.
          </p>
        </div>
      </div>
    </section>
  );
}
