
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type InputProps = ComponentProps<"input"> & {
  invalid?: boolean;
};

export function Input({
  className,
  invalid = false,
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        `
          h-12 w-full rounded-xl
          border border-border
          bg-white px-4
          text-sm text-wine
          placeholder:text-muted/70
          transition-colors duration-200
          focus:border-burgundy
          focus:outline-none focus:ring-2
          focus:ring-burgundy/15
          disabled:cursor-not-allowed
          disabled:opacity-50
          motion-reduce:transition-none
        `,
        invalid &&
          "border-error focus:border-error focus:ring-error/10",
        className
      )}
    />
  );
}
