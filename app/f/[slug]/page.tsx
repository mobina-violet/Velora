import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PublicForm } from "@/features/forms/components/public-form";
import { getThemeColor } from "@/features/forms/lib/form-themes";
import { getPublicForm } from "@/features/forms/server/get-public-form";
import { ViewTracker } from "@/features/views/components/view-tracker";

export const metadata: Metadata = {
  title: "Form | Velora",
  robots: { index: false, follow: false },
};

function FormBanner({ color }: { color: string }) {
  return (
    <div
      style={{ backgroundColor: color }}
      className="relative flex h-28 items-center overflow-hidden px-8"
    >
      <Image
        src="/images/flowers/blush-lily.webp"
        alt=""
        width={221}
        height={211}
        className="absolute -right-6 -top-8 w-40 rotate-12 object-contain"
      />

      <span className="relative font-display text-3xl text-white">
        Velora.
      </span>
    </div>
  );
}

async function PublicFormContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const form = await getPublicForm(slug);

  if (!form) {
    notFound();
  }

  return (
    <>
      <FormBanner color={getThemeColor(form.theme)} />
      <PublicForm form={form} />
      <ViewTracker slug={form.slug} />
    </>
  );
}

export default function PublicFormPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-ivory px-4 py-10 sm:py-14">
      <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-[28px] border border-white bg-white shadow-xl shadow-burgundy/10">
        <Suspense
          fallback={
            <>
              <FormBanner color={getThemeColor(null)} />

              <p role="status" className="p-8 text-sm text-muted">
                Loading form…
              </p>
            </>
          }
        >
          <PublicFormContent params={params} />
        </Suspense>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Powered by Velora
      </p>
    </main>
  );
}