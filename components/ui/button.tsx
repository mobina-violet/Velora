
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  `inline-flex items-center justify-center gap-2
   whitespace-nowrap rounded-full font-medium
   transition-all duration-300
   motion-reduce:transition-none
   disabled:pointer-events-none disabled:opacity-50`,
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-md hover:bg-primary-hover",

        secondary:
          "bg-secondary text-secondary-foreground hover:opacity-80",

        outline:
          "border border-primary text-primary hover:bg-secondary",

        ghost:
          "text-foreground hover:bg-secondary",

        glass:
          "border border-white/50 bg-white/40 text-wine backdrop-blur-md hover:bg-white/70",
      },

      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "size-10 p-0",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        buttonVariants({ variant, size }),
        className
      )}
      {...props}
    />
  );
}
