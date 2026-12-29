import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesColumnIncreasing,
  Eye,
  FileText,
  Inbox,
  Layers3,
} from "lucide-react";

import { CreateFormButton } from "@/features/forms/components/create-form-button";

type DashboardOverviewProps = {
  name: string;
  // null یعنی عدد در دسترس نیست (مثلاً خطا در خوندن دیتابیس)
  totalForms: number | null;
  totalResponses: number | null;
  totalViews: number | null;
  // درصد (۰ تا ۱۰۰)؛ null یعنی هنوز بازدیدی نیست
  completionRate: number | null;
};

export function DashboardOverview({
  name,
  totalForms,
  totalResponses,
  totalViews,
  completionRate,
}: DashboardOverviewProps) {
  const firstName = name.trim().split(/\s+/)[0] || "Creator";

  const metrics: {
    label: string;
    icon: typeof Layers3;
    value: string | number | null;
  }[] = [
    { label: "Total forms", icon: Layers3, value: totalForms },
    { label: "Total views", icon: Eye, value: totalViews },
    { label: "Responses", icon: Inbox, value: totalResponses },
    {
      label: "Completion rate",
      icon: ChartNoAxesColumnIncreasing,
      value: completionRate === null ? null : `${completionRate}%`,
    },
  ];

  return (
    <div className="space-y-7">
      <section className="relative isolate overflow-hidden rounded-[30px] border border-[#ead0d7] bg-linear-to-br from-[#fff9f7] via-[#f7e1e4] to-[#e9adbd] shadow-[0_12px_42px_rgba(128,38,60,0.07)]">
        <div className="relative z-10 max-w-2xl px-6 py-10 sm:px-9 sm:py-12 xl:pr-24">
          <p className="mb-4 text-sm font-medium text-burgundy">Dashboard</p>
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-wine sm:text-5xl">
            Welcome back, <span className="break-words italic text-burgundy">{firstName}.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-wine/75 sm:text-base">
            Manage your forms and keep track of how they are performing.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/dashboard/forms" className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-burgundy to-wine px-5 py-3 text-sm font-medium text-white shadow-md transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy">
              View my forms <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <CreateFormButton variant="outline" placement="above" />
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[39%] overflow-hidden xl:block">
          <div className="absolute -bottom-16 -right-14 size-[360px] rotate-[-18deg] rounded-[75px] bg-wine/10" />
          <div className="absolute inset-y-0 right-0 w-4/5">
            <Image src="/images/dashboard/wine-silk.webp" alt="" fill sizes="(min-width: 1280px) 400px, 1px" className="rounded-l-[90px] object-cover opacity-70" />
          </div>
          <div className="absolute right-8 top-[13%] w-[190px] rotate-[7deg] rounded-[24px] border border-white/75 bg-ivory/90 p-3 shadow-2xl backdrop-blur-sm">
            <div className="relative h-24 overflow-hidden rounded-2xl bg-blush/75">
              <Image src="/images/dashboard/blush-lily.webp" alt="" fill sizes="180px" className="object-contain" />
            </div>
            <p className="mt-3 font-display text-lg text-wine">Client intake</p>
            <div className="mt-3 space-y-2.5">
              <div className="h-2 w-14 rounded-full bg-rose/75" />
              <div className="h-7 rounded-lg border border-[#e8cdd5] bg-white/85" />
              <div className="h-2 w-20 rounded-full bg-rose/75" />
              <div className="h-7 rounded-lg border border-[#e8cdd5] bg-white/85" />
              <div className="h-6 w-20 rounded-full bg-burgundy" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="metrics-title">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="metrics-title" className="font-display text-2xl text-wine">At a glance</h2>
          <p className="text-xs text-muted">Completion rate is responses divided by views.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {metrics.map(({ label, icon: Icon, value }) => (
            <article key={label} className="min-w-0 rounded-2xl border border-[#ead6db] bg-white/75 p-4 shadow-[0_5px_20px_rgba(128,38,60,0.04)] sm:p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-blush text-burgundy">
                <Icon size={20} aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-3xl text-wine" aria-label={value === null ? "Not available" : undefined}>
                {value === null ? "—" : value}
              </p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
        <article className="rounded-[26px] border border-[#ead6db] bg-white/75 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-wine">Your forms</h2>
            <Link href="/dashboard/forms" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:underline">
              View all <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid min-h-[180px] place-items-center rounded-[20px] border border-dashed border-rose/80 bg-ivory/70 p-6 text-center">
            <div>
              <FileText size={30} className="mx-auto text-burgundy" aria-hidden="true" />
              <p className="mt-3 font-medium text-wine">Your form workspace</p>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-muted">
                Create, edit and publish your forms from My forms.
              </p>
            </div>
          </div>
        </article>

        <aside className="relative isolate overflow-hidden rounded-[26px] bg-wine p-6 text-white">
          <Image src="/images/dashboard/wine-silk.webp" alt="" fill sizes="(min-width: 1280px) 290px, 100vw" className="-z-10 object-cover opacity-50" />
          <h2 className="font-display text-2xl">Form design tip</h2>
          <p className="mt-3 max-w-xs text-sm leading-7 text-white/90">
            Keep questions focused, label every field clearly, and ask only for the information you need.
          </p>
          <div className="relative ml-auto mt-5 size-28">
            <Image src="/images/dashboard/blush-lily.webp" alt="" fill sizes="112px" className="object-contain" />
          </div>
        </aside>
      </section>
    </div>
  );
}