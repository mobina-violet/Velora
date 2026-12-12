
import Image from "next/image";

import {
  Sparkles,
  ChartNoAxesColumn,
  Download,
  Activity,
} from "lucide-react";

import {
  AnalyticsDashboard,
} from "./analytics-dashboard";

const benefits = [
  {
    icon: ChartNoAxesColumn,
    label: "Meaningful insights",
  },
  {
    icon: Activity,
    label: "Interactive reports",
  },
  {
    icon: Download,
    label: "Easy data export",
  },
];

export function AnalyticsSection() {
  return (
    <section
      id="analytics"
      aria-labelledby="analytics-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28
        bg-linear-to-br
        from-[#FFF8F6] via-[#F4DCE0] to-[#EBCBD3]
        py-20 sm:py-28 lg:py-32
      "
    >
      <Image
        src="/images/ribbons/burgundy-wave.webp"
        alt=""
        width={380}
        height={141}
        className="
          pointer-events-none absolute
          -right-28 -top-14 -z-10
          w-[500px] rotate-12 opacity-50
        "
      />

      <Image
        src="/images/flowers/blush-lily.webp"
        alt=""
        width={221}
        height={211}
        className="
          pointer-events-none absolute
          -bottom-16 -left-16 -z-10
          hidden w-96 rotate-12
          opacity-50 lg:block
        "
      />

      <div className="
        mx-auto max-w-7xl px-5 sm:px-10
      ">
        <div className="
          mx-auto mb-12 max-w-4xl text-center
        ">
          <span className="
            mb-6 inline-flex items-center
            gap-2 rounded-full
            border border-white/80
            bg-white/60 px-4 py-2
            text-xs font-medium text-burgundy
          ">
            <Sparkles size={14} />
            Insights that matter
          </span>

          <h2
            id="analytics-heading"
            className="
              font-display
              text-[clamp(2.5rem,5vw,4.5rem)]
              leading-[1.05]
              tracking-[-0.045em] text-wine
            "
          >
            Beyond the answers.

            <span className="
              block italic text-burgundy
            ">
              Discover the meaning.
            </span>
          </h2>

          <p className="
            mx-auto mt-6 max-w-xl
            text-base leading-relaxed text-muted
          ">
            Beautiful forms deserve meaningful
            insights. Explore responses, understand
            performance and turn every interaction
            into a new opportunity.
          </p>

          <div className="
            mt-7 flex flex-wrap
            justify-center gap-5
          ">
            {benefits.map(({ icon: Icon, label }) => (
              <span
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
              </span>
            ))}
          </div>
        </div>

        <AnalyticsDashboard />
      </div>
    </section>
  );
}
