
import type { ReactNode } from "react";
import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { BrandLogo } from
  "@/components/layout/brand-logo";

import { AuthVisual } from
  "@/features/auth/components/auth-visual";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main
      className="
        grid min-h-dvh bg-ivory
        lg:grid-cols-[1fr_1fr] lg:p-4
      "
    >
      <AuthVisual />

      <div
        className="
          relative flex min-w-0
          flex-col px-6 py-8
          sm:px-12 lg:px-16
        "
      >
        <header
          className="
            flex flex-wrap items-center
            justify-between gap-4
          "
        >
          <div className="lg:hidden">
            <BrandLogo />
          </div>

          <Link
            href="/"
            className="
              inline-flex items-center
              gap-2 rounded-full border
              border-border bg-white/60
              px-4 py-2 text-xs
              font-medium text-burgundy
              transition-colors hover:bg-blush
            "
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>
        </header>

        <div
          className="
            flex flex-1 items-center
            justify-center py-12
          "
        >
          {children}
        </div>

        <footer className="text-center text-xs text-muted">
          Velora — Designed with intention.
        </footer>
      </div>
    </main>
  );
}
