
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type MetricCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  highlighted?: boolean;
};

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  highlighted = false,
}: MetricCardProps) {
  return (
    <article
      className={cn(
        `
          group min-w-0 rounded-[22px]
          border p-5 transition-shadow
          duration-300 hover:shadow-md
          motion-reduce:transition-none
        `,
        highlighted
          ? "border-burgundy bg-linear-to-br from-burgundy to-wine text-white"
          : "border-border bg-ivory text-wine"
      )}
    >
      <div className="
        mb-5 flex items-center
        justify-between gap-2
      ">
        <span className="
          text-xs font-medium
        ">
          {title}
        </span>

        <div
          className={cn(
            `
              flex size-10 shrink-0
              items-center justify-center
              rounded-xl
            `,
            highlighted
              ? "bg-white/15 text-white"
              : "bg-blush text-burgundy"
          )}
        >
          <Icon
            size={19}
            aria-hidden="true"
          />
        </div>
      </div>

      <p className="
        font-display text-3xl
        tracking-tight tabular-nums
        sm:text-4xl
      ">
        {value}
      </p>

      <p
        className={cn(
          "mt-2 text-xs leading-relaxed",
          highlighted
            ? "text-white/75"
            : "text-muted"
        )}
      >
        {description}
      </p>
    </article>
  );
}
