
import Image from "next/image";

import { HeroContent } from "./hero-content";
import { BuilderPreview } from "./builder-preview";

export function HeroSection() {
  return (
    <section
      id="home"
      className="
        relative isolate overflow-hidden
        bg-[#FFF8F6] pb-24 pt-36
        sm:pt-44 lg:pb-32
      "
    >
      {/* Background gradients */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-20
          bg-linear-to-br
          from-[#FFF8F6] via-[#F4DCE0] to-[#E8BCC7]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-24 top-12 -z-10 size-[500px]
          rounded-full bg-rose/40 blur-3xl
        "
      />

      {/* Burgundy silk ribbon */}

      <Image
        src="/images/ribbons/burgundy-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -left-24 -top-10 -z-10
          w-[380px] -rotate-12 opacity-90
          lg:w-[470px]
        "
      />

      {/* Floating petals */}

      <Image
        src="/images/petals/petal-collection.webp"
        alt=""
        width={421}
        height={143}
        className="
          pointer-events-none absolute
          bottom-10 left-[28%] -z-10
          hidden w-56 -rotate-12
          opacity-60 lg:block
        "
      />

      {/* Silk ribbon at bottom right */}

      <Image
        src="/images/ribbons/burgundy-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -bottom-14 -right-20 -z-10
          w-[400px] rotate-[-25deg]
          lg:w-[500px]
        "
      />

      {/* Main layout */}

      <div className="
        relative mx-auto grid max-w-7xl
        items-center gap-14 px-6
        sm:px-10 lg:grid-cols-[0.9fr_1.1fr]
        lg:gap-10
      ">
        <HeroContent />

        <BuilderPreview />
      </div>
    </section>
  );
}
