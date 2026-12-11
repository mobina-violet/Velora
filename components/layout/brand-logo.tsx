
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  variant?: "light" | "dark";
};

export function BrandLogo({
  className,
  variant = "light",
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Velora home"
      className={cn(
        "inline-flex shrink-0 items-center gap-2 whitespace-nowrap",
        className
      )}
    >
      <Image
        src="/brand/logo-icon.svg"
        alt=""
        width={32}
        height={32}
        className={cn(
          "size-8 shrink-0 object-contain",
          variant === "dark" && "brightness-0 invert"
        )}
      />

      <span
        className={cn(
          "font-display text-[28px] font-medium leading-none tracking-[-0.04em]",
          variant === "dark"
            ? "text-white"
            : "text-burgundy"
        )}
      >
        Velora
      </span>
    </Link>
  );
}
