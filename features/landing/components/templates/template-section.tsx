
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { TemplatesGallery } from "./template-gallery";

export function TemplatesSection() {
  return (
    <section
      id="templates"
      aria-labelledby="templates-heading"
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
          -right-40 top-0 -z-10
          size-[500px] rounded-full
          bg-blush/70 blur-3xl
        "
      />

      <Image
        src="/images/flowers/burgundy-branch.webp"
        alt=""
        width={220}
        height={240}
        className="
          pointer-events-none absolute
          -right-5 -top-8 -z-10 hidden
          w-64 rotate-[-20deg]
          opacity-40 lg:block
        "
      />

      <div className="
        mx-auto max-w-7xl px-6 sm:px-10
      ">
        <div className="
          mb-12 flex flex-col gap-6
          lg:flex-row lg:items-end
          lg:justify-between
        ">
          <div>
            <span className="
              mb-6 inline-flex items-center gap-2
              rounded-full border border-rose/30
              bg-blush/60 px-4 py-2
              text-xs font-medium text-burgundy
            ">
              <Sparkles size={14} />
              The Velora collection
            </span>

            <h2
              id="templates-heading"
              className="
                font-display
                text-[clamp(2.5rem,5vw,4.5rem)]
                leading-[1.05]
                tracking-[-0.045em] text-wine
              "
            >
              A beautiful

              <span className="
                block italic text-burgundy
              ">
                starting point.
              </span>
            </h2>
          </div>

          <p className="
            max-w-sm text-base leading-relaxed
            text-muted lg:pb-2
          ">
            Discover thoughtfully crafted templates
            for every occasion. Make them yours,
            or start with a blank canvas.
          </p>
        </div>

        <TemplatesGallery />

        <div className="
          mt-10 flex flex-col items-center
          justify-between gap-5
          rounded-[28px] border border-rose/30
          bg-blush/40 p-6
          sm:flex-row sm:p-8
        ">
          <div>
            <h3 className="
              font-display text-2xl text-wine
            ">
              Something uniquely yours?
            </h3>

            <p className="
              mt-2 text-sm text-muted
            ">
              Every beautiful idea starts somewhere.
            </p>
          </div>

          <a
            href="#builder"
            className="
              inline-flex shrink-0 items-center
              justify-center rounded-full
              bg-burgundy px-6 py-3
              text-sm font-medium text-white
              transition-colors hover:bg-wine
            "
          >
            Explore the builder
          </a>
        </div>
      </div>
    </section>
  );
}
