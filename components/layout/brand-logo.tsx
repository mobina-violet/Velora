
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
        "inline-flex items-center shrink-0",
        className
      )}
    >
      <Image
        src={
          variant === "dark"
            ? "/brand/logo-white.svg"
            : "/brand/logo.svg"
        }
        alt="Velora"
        width={132}
        height={40}
        className="h-9 w-auto object-contain"
      />
    </Link>
  );
}
