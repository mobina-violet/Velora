
"use client";

import { useState } from "react";
import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import {
  Type,
  Mail,
  Hash,
  List,
  CalendarDays,
  Star,
  GripVertical,
  Check,
  MousePointer2,
  ChartNoAxesColumn,
  GitBranch,
  ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";

const fields = [
  { label: "Text input", icon: Type },
  { label: "Email", icon: Mail },
  { label: "Number", icon: Hash },
  { label: "Dropdown", icon: List },
  { label: "Date", icon: CalendarDays },
  { label: "Rating", icon: Star },
];

const themes = [
  { name: "Burgundy", color: "#80263C" },
  { name: "Rose", color: "#A83E5A" },
  { name: "Forest", color: "#316B5D" },
  { name: "Cobalt", color: "#3454B5" },
];

export function BuilderPreview() {
  const [theme, setTheme] = useState(themes[0]);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 35, scale: 0.96 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : 0.15,
      }}
      className="relative z-10 mx-auto w-full max-w-[720px]"
    >
      {/* Decorative orbit */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -inset-4 rotate-[-12deg]
          rounded-[50%] border border-white/80
        "
      />

      {/* Builder window */}

      <div
        className="
          relative rounded-[28px] border
          border-white/80 bg-white/50 p-2
          shadow-[0_30px_80px_rgba(69,19,36,0.18)]
          backdrop-blur-xl
        "
      >
        <div className="
          overflow-hidden rounded-[21px]
          border border-white bg-[#FFF8F6]/95
        ">
          {/* Toolbar */}

          <div className="
            flex items-center justify-between
            gap-3 border-b border-border p-3
          ">
            <Image
              src="/brand/logo.svg"
              alt="Velora"
              width={370}
              height={110}
              className="h-6 w-auto"
            />

            <div className="
              hidden items-center gap-1
              rounded-full bg-blush/60 p-1 sm:flex
            ">
              {["Builder", "Design", "Logic"].map(
                (tab, index) => (
                  <span
                    key={tab}
                    className={cn(
                      "rounded-full px-2.5 py-1.5 text-[10px]",
                      index === 0
                        ? "bg-burgundy text-white"
                        : "text-wine/70"
                    )}
                  >
                    {tab}
                  </span>
                )
              )}
            </div>

            <span className="
              rounded-full bg-burgundy px-3
              py-1.5 text-[10px] text-white
            ">
              Publish
            </span>
          </div>

          <div className="
            grid grid-cols-1
            sm:grid-cols-[108px_minmax(0,1fr)]
            xl:grid-cols-[110px_minmax(0,1fr)_115px]
          ">
            {/* Field library */}

            <aside className="
              hidden border-r border-border
              bg-white/40 p-3 sm:block
            ">
              <h3 className="
                mb-3 text-[10px] font-semibold
                text-wine
              ">
                Add field
              </h3>

              <div className="space-y-2">
                {fields.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="
                      flex items-center gap-1.5
                      rounded-lg border border-border
                      bg-white/70 p-2
                      text-[9px] text-wine
                    "
                  >
                    <Icon
                      size={12}
                      className="shrink-0 text-burgundy"
                    />

                    <span className="flex-1">
                      {label}
                    </span>

                    <GripVertical
                      size={10}
                      className="shrink-0 opacity-40"
                    />
                  </div>
                ))}
              </div>
            </aside>

            {/* Form preview */}

            <div className="
              min-w-0 bg-blush/40 p-4 sm:p-5
            ">
              <div className="
                overflow-hidden rounded-2xl
                border border-white bg-white
                shadow-xl shadow-burgundy/10
              ">
                <div
                  className="
                    relative h-28 overflow-hidden
                    transition-colors duration-300
                    motion-reduce:transition-none
                  "
                  style={{
                    backgroundColor: theme.color,
                  }}
                >
                  <Image
                    src="/images/flowers/blush-lily.webp"
                    alt=""
                    width={221}
                    height={211}
                    className="
                      absolute -right-5 -top-5
                      w-40 rotate-12 object-contain
                    "
                  />

                  <div className="
                    absolute inset-0 bg-linear-to-r
                    from-black/20 to-transparent
                  "/>
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <h3 className="
                      font-display text-xl
                      font-semibold text-wine
                    ">
                      Client Intake Form
                    </h3>

                    <p className="
                      mt-1 text-[11px] text-muted
                    ">
                      Tell us about your next project.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {["Full name", "Work email"].map(
                      (label) => (
                        <div key={label}>
                          <span className="
                            mb-1.5 block text-[10px]
                            font-medium text-wine
                          ">
                            {label} *
                          </span>

                          <div className="
                            rounded-lg border border-border
                            bg-[#FFF8F6] px-3 py-2.5
                            text-[10px] text-muted
                          ">
                            {label === "Full name"
                              ? "Your name"
                              : "you@company.com"}
                          </div>
                        </div>
                      )
                    )}

                    <div>
                      <span className="
                        mb-1.5 block text-[10px]
                        font-medium text-wine
                      ">
                        Project type
                      </span>

                      <div className="
                        flex items-center justify-between
                        rounded-lg border border-border
                        bg-[#FFF8F6] px-3 py-2.5
                        text-[10px] text-muted
                      ">
                        Select a project

                        <ChevronDown size={12} />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: theme.color,
                    }}
                    className="
                      rounded-lg py-2.5 text-center
                      text-xs font-medium text-white
                      transition-colors duration-300
                      motion-reduce:transition-none
                    "
                  >
                    Continue
                  </div>
                </div>
              </div>
            </div>

            {/* Appearance panel */}

            <aside className="
              border-t border-border bg-white/50 p-3
              sm:col-span-2
              xl:col-span-1 xl:border-l xl:border-t-0
            ">
              <h3 className="
                mb-3 text-[11px] font-semibold
                text-wine
              ">
                Appearance
              </h3>

              <p className="
                mb-2 text-[10px] text-muted
              ">
                Brand color
              </p>

              <div className="flex flex-wrap gap-1.5">
                {themes.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`${item.name} theme`}
                    aria-pressed={
                      theme.name === item.name
                    }
                    onClick={() => setTheme(item)}
                    style={{
                      backgroundColor: item.color,
                    }}
                    className="
                      flex size-8 items-center
                      justify-center rounded-full
                      border border-white text-white
                      transition-transform hover:scale-110
                      motion-reduce:transition-none
                      xl:size-5
                    "
                  >
                    {theme.name === item.name && (
                      <Check size={12} />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-5 hidden xl:block">
                <p className="text-[10px] text-muted">
                  Corner radius
                </p>

                <div className="mt-2 flex gap-2">
                  {[2, 6, 12].map((radius) => (
                    <div
                      key={radius}
                      style={{ borderRadius: radius }}
                      className="
                        size-6 border border-rose
                        bg-blush/50
                      "
                    />
                  ))}
                </div>

                <p className="
                  mb-2 mt-5 text-[10px] text-muted
                ">
                  Typography
                </p>

                <div className="
                  rounded-md border border-border
                  bg-white p-2 text-[9px] text-wine
                ">
                  Playfair Display
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Floating labels */}

      <div className="
        absolute -right-4 -top-5 hidden
        items-center gap-2 rounded-full border
        border-white bg-white/85 px-4 py-3
        text-xs text-wine shadow-lg sm:flex
      ">
        <MousePointer2
          size={16}
          className="text-burgundy"
        />
        Drag &amp; drop
      </div>

      <div className="
        absolute -bottom-5 -left-3 hidden
        items-center gap-2 rounded-full border
        border-white bg-white/85 px-4 py-3
        text-xs text-wine shadow-lg sm:flex
      ">
        <ChartNoAxesColumn
          size={16}
          className="text-burgundy"
        />
        Response analytics
      </div>

      <div className="
        absolute -right-5 bottom-20 hidden
        items-center gap-2 rounded-full border
        border-white bg-white/85 px-3 py-3
        text-xs text-wine shadow-lg xl:flex
      ">
        <GitBranch
          size={15}
          className="text-burgundy"
        />
        Conditional logic
      </div>
    </motion.div>
  );
}
