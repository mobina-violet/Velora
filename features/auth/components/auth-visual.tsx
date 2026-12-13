
import Image from "next/image";

import { Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

export function AuthVisual() {
  return (
    <aside className="
      relative isolate hidden min-h-[calc(100dvh-2rem)]
      flex-col justify-between overflow-hidden
      rounded-[36px] bg-wine p-12
      text-white lg:flex xl:p-16
    ">
      <Image
        src="/images/backgrounds/wine-silk.webp"
        alt=""
        fill
        sizes="50vw"
        className="-z-20 object-cover opacity-40"
      />

      <div className="
        absolute inset-0 -z-10
        bg-linear-to-br from-wine/70
        via-burgundy/50 to-wine/80
      "/>

      <Image
        src="/images/ribbons/blush-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -bottom-10 -left-32 -z-10
          w-[700px] rotate-[-25deg]
          opacity-80
        "
      />

      <Image
        src="/images/flowers/blush-lily.webp"
        alt=""
        width={221}
        height={211}
        className="
          pointer-events-none absolute
          -bottom-10 -right-24 -z-10
          w-[440px] rotate-[-15deg]
          opacity-80
        "
      />

      <BrandLogo variant="dark" />

      <div className="relative max-w-xl">
        <div className="
          mb-7 inline-flex items-center
          gap-2 rounded-full border
          border-white/20 bg-white/10
          px-4 py-2 text-xs text-blush
          backdrop-blur-md
        ">
          <Sparkles size={14} />
          Your creative space
        </div>

        <p className="
          font-display
          text-[clamp(3rem,4.5vw,5.6rem)]
          leading-[1.05] tracking-[-0.045em]
        ">
          Every idea

          <span className="block">
            deserves a
          </span>

          <span className="
            block italic text-blush
          ">
            beautiful start.
          </span>
        </p>

        <p className="
          mt-7 max-w-sm text-base
          leading-relaxed text-white/75
        ">
          Build meaningful forms, discover new
          possibilities and bring your creativity
          to life.
        </p>
      </div>

      <p className="
        relative text-xs
        tracking-wide text-white/65
      ">
        The art of asking.
        The beauty of connecting.
      </p>
    </aside>
  );
}
