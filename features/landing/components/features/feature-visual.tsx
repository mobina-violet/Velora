
import {
  GripVertical,
  Type,
  Mail,
  CheckCircle2,
  Link2,
  ArrowUpRight,
  Check,
} from "lucide-react";

import type { FeatureKind } from "./features-data";

type FeatureVisualProps = {
  kind: FeatureKind;
};

export function FeatureVisual({
  kind,
}: FeatureVisualProps) {
  switch (kind) {
    case "builder":
      return (
        <div className="mx-auto w-full max-w-[320px] space-y-2">
          {[
            { label: "Text input", icon: Type },
            { label: "Email address", icon: Mail },
            { label: "Multiple choice", icon: CheckCircle2 },
          ].map(({ label, icon: Icon }, index) => (
            <div
              key={label}
              className={`
                flex items-center gap-3 rounded-xl
                border border-white/40 bg-white/90
                px-4 py-3 text-sm text-wine
                shadow-lg transition-transform duration-500
                motion-reduce:transition-none
                ${
                  index === 1
                    ? "motion-safe:group-hover:translate-x-5 motion-safe:group-hover:-rotate-2"
                    : ""
                }
              `}
            >
              <GripVertical
                size={14}
                className="opacity-40"
              />

              <Icon size={16} />

              <span className="flex-1">
                {label}
              </span>
            </div>
          ))}
        </div>
      );

    case "logic":
      return (
        <div className="flex flex-col items-center">
          <div className="
            rounded-xl border border-rose/30
            bg-white px-4 py-2 text-xs
            font-medium text-wine shadow-sm
          ">
            Your answer
          </div>

          <div className="relative h-8 w-[70%]">
            <div className="
              absolute left-1/2 top-0
              h-4 w-px bg-burgundy/40
            "/>

            <div className="
              absolute inset-x-0 top-4
              h-px bg-burgundy/40
            "/>

            <div className="
              absolute bottom-0 left-0
              h-4 w-px bg-burgundy/40
            "/>

            <div className="
              absolute bottom-0 right-0
              h-4 w-px bg-burgundy/40
            "/>
          </div>

          <div className="
            flex w-full justify-between gap-2
          ">
            <div className="
              rounded-lg bg-burgundy px-3 py-2
              text-[10px] text-white
            ">
              Option A
            </div>

            <div className="
              rounded-lg border border-rose/30
              bg-white px-3 py-2
              text-[10px] text-wine
            ">
              Option B
            </div>
          </div>
        </div>
      );

    case "analytics":
      return (
        <div className="
          flex h-28 items-end justify-center gap-2
        ">
          {[32, 48, 40, 65, 54, 82, 72, 100].map(
            (height, index) => (
              <div
                key={index}
                style={{ height: `${height}%` }}
                className="
                  w-full origin-bottom rounded-t-lg
                  bg-linear-to-t from-burgundy to-rose
                  transition-transform duration-500
                  motion-safe:group-hover:scale-y-90
                  motion-reduce:transition-none
                "
              />
            )
          )}
        </div>
      );

    case "themes":
      return (
        <div className="space-y-4">
          <div className="
            flex justify-center gap-2
          ">
            {[
              "#451324",
              "#80263C",
              "#D79BAA",
              "#F4DCE0",
            ].map((color, index) => (
              <div
                key={color}
                style={{ backgroundColor: color }}
                className="
                  flex size-9 items-center justify-center
                  rounded-full border-2 border-white
                  shadow-sm transition-transform
                  motion-safe:group-hover:-translate-y-1
                  motion-reduce:transition-none
                "
              >
                {index === 1 && (
                  <Check size={15} color="white" />
                )}
              </div>
            ))}
          </div>

          <div className="
            text-center font-display
            text-4xl italic text-burgundy
          ">
            Aa.
          </div>
        </div>
      );

    case "templates":
      return (
        <div className="
          relative mx-auto h-28 w-full max-w-44
        ">
          <div className="
            absolute inset-0 -rotate-6 rounded-xl
            border border-rose/30 bg-blush
            transition-transform duration-500
            motion-safe:group-hover:-rotate-12
            motion-reduce:transition-none
          "/>

          <div className="
            absolute inset-0 rotate-3 rounded-xl
            border border-border bg-white p-3
            shadow-lg transition-transform duration-500
            motion-safe:group-hover:rotate-6
            motion-reduce:transition-none
          ">
            <div className="
              mb-3 h-5 rounded-md bg-burgundy
            "/>

            <div className="space-y-2">
              <div className="
                h-3 rounded bg-blush
              "/>

              <div className="
                h-3 w-3/4 rounded bg-blush
              "/>

              <div className="
                h-4 w-1/2 rounded-md bg-rose
              "/>
            </div>
          </div>
        </div>
      );

    case "publishing":
      return (
        <div className="
          mx-auto w-full max-w-xs space-y-3
        ">
          <div className="
            flex items-center gap-2 rounded-xl
            border border-white/20 bg-white/10
            p-3 text-xs text-white
          ">
            <Link2 size={16} />

            <span className="min-w-0 flex-1 truncate">
              velora.app/f/your-form
            </span>

            <ArrowUpRight size={15} />
          </div>

          <div className="
            flex items-center justify-center gap-2
            rounded-full bg-white/15 px-4 py-2
            text-xs text-white
          ">
            <CheckCircle2 size={14} />
            Ready to publish
          </div>
        </div>
      );
  }
}
