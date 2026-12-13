
import { Suspense } from "react";
import { redirect } from "next/navigation";

import {
  LogOut,
  ShieldCheck,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import { logoutAction } from
  "@/features/auth/actions/auth-actions";

import { BrandLogo } from
  "@/components/layout/brand-logo";

import { Button } from "@/components/ui/button";

async function DashboardContent() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const name =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : user.email ?? "Creator";

  return (
    <div className="min-h-dvh bg-ivory">

      {/* Header */}

      <header className="
        border-b border-border bg-white
      ">
        <div className="
          mx-auto flex max-w-7xl
          flex-wrap items-center
          justify-between gap-4
          px-6 py-5
        ">
          <BrandLogo />

          <form action={logoutAction}>
            <Button
              variant="outline"
              type="submit"
            >
              <LogOut size={16} />
              Sign out
            </Button>
          </form>
        </div>
      </header>

      {/* Dashboard */}

      <main className="
        mx-auto max-w-7xl
        space-y-6 px-6 py-10
      ">
        <section className="
          relative isolate overflow-hidden
          rounded-[32px] bg-linear-to-br
          from-burgundy to-wine
          p-8 text-white sm:p-12
        ">
          <div className="
            pointer-events-none absolute
            -right-20 -top-20 -z-10
            size-96 rounded-full
            bg-rose/20 blur-3xl
          "/>

          <div className="
            mb-5 flex items-center gap-2
            text-xs font-medium text-blush
          ">
            <Sparkles size={15} />
            Your creative workspace
          </div>

          <h1 className="
            wrap-break-word font-display
            text-4xl sm:text-6xl
          ">
            Welcome, {name}.
          </h1>

          <p className="
            mt-5 font-display text-2xl
            italic text-blush
          ">
            Let&apos;s create something beautiful.
          </p>

          <p className="mt-3 text-sm text-white/75">
            Your next beautiful idea starts here.
          </p>
        </section>

        {/* Authentication status */}

        <section className="
          flex flex-wrap items-center gap-4
          rounded-2xl border border-border
          bg-white p-6
        ">
          <div className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-success/10
            text-success
          ">
            <ShieldCheck size={24} />
          </div>

          <div className="min-w-0">
            <h2 className="font-medium text-wine">
              Authentication successful
            </h2>

            <p className="
              mt-1 wrap-break-word
              text-sm text-muted
            ">
              {user.email}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function DashboardLoading() {
  return (
    <div
      role="status"
      className="
        flex min-h-dvh items-center
        justify-center gap-3
        bg-ivory text-burgundy
      "
    >
      <LoaderCircle
        size={22}
        className="motion-safe:animate-spin"
      />

      Loading your workspace...
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent />
    </Suspense>
  );
}
