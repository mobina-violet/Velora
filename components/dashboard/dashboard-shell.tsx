import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LogOut, PanelsTopLeft } from "lucide-react";

import { logoutAction } from "@/features/auth/actions/auth-actions";
import { DashboardNavigation } from "./dashboard-navigation";

type DashboardShellProps = {
  user: { name: string; email: string };
  children: ReactNode;
};

export function DashboardShell({ user, children }: DashboardShellProps) {
  const initial = Array.from(user.name)[0]?.toUpperCase() ?? "V";

  return (
    <div className="min-h-dvh bg-[#fff8f6] lg:grid lg:grid-cols-[244px_minmax(0,1fr)] print:block print:min-h-0">
      <aside className="relative hidden h-dvh overflow-hidden bg-wine text-white lg:sticky lg:top-0 lg:flex lg:flex-col print:hidden">
        <Image
          src="/images/dashboard/wine-silk.webp"
          alt=""
          fill
          sizes="244px"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-linear-to-b from-wine via-wine/95 to-wine/30" />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <Link href="/dashboard" className="mx-5 mb-7 mt-7 flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-white">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff8f6]">
              <Image src="/images/dashboard/logo-icon.svg" alt="" width={26} height={26} unoptimized />
            </span>
            <span className="font-display text-3xl tracking-tight">Velora</span>
          </Link>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <DashboardNavigation />
          </div>

          <div className="mx-4 mb-5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <PanelsTopLeft size={20} className="mb-3 text-[#f4dce0]" aria-hidden="true" />
            <p className="text-sm font-semibold">Personal workspace</p>
            <p className="mt-1 text-xs text-white/70">Your forms, in one place.</p>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="border-b border-[#e8d0d5] bg-white/85 backdrop-blur-xl print:hidden">
          <div className="mx-auto flex min-h-[72px] max-w-[1520px] items-center justify-between gap-3 px-4 py-3 sm:px-7 lg:px-8">
            <div className="flex min-w-0 items-center gap-2">
              <Link href="/dashboard" className="flex items-center gap-2 text-wine lg:hidden">
                <Image src="/images/dashboard/logo-icon.svg" alt="" width={28} height={28} unoptimized />
                <span className="font-display text-2xl">Velora</span>
              </Link>
              <span className="hidden text-sm font-medium text-wine lg:inline">Personal workspace</span>
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-sm font-semibold text-wine" aria-hidden="true">
                  {initial}
                </div>
                <div className="hidden min-w-0 max-w-36 sm:block">
                  <p className="truncate text-sm font-semibold text-wine">{user.name}</p>
                  <p className="truncate text-xs text-muted">{user.email}</p>
                </div>
              </div>

              <form action={logoutAction}>
                <button
                  type="submit"
                  aria-label="Sign out"
                  className="flex shrink-0 items-center gap-2 rounded-full border border-[#e8d0d5] bg-white px-3 py-2.5 text-sm font-medium text-wine transition hover:bg-blush/60 focus-visible:outline-2 focus-visible:outline-burgundy"
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </form>
            </div>
          </div>
          <DashboardNavigation mobile />
        </header>

        <main className="mx-auto max-w-[1520px] px-4 py-6 sm:px-7 lg:px-8 lg:py-8 print:max-w-none print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}