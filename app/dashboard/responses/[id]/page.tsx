import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Inbox, TriangleAlert } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { formIdSchema } from "@/features/forms/schemas/form-schema";
import { getUserForm } from "@/features/forms/server/get-user-form";
import { PrintButton } from "@/features/print/components/print-button";
import { ExportCsvButton } from "@/features/responses/components/export-csv-button";
import { ResponsesTable } from "@/features/responses/components/responses-table";
import { getCompletionRate } from "@/features/views/lib/completion-rate";
import { getViewCounts } from "@/features/views/server/get-view-counts";
import {
  getFormResponses,
  RESPONSES_PAGE_LIMIT,
} from "@/features/responses/server/get-form-responses";

export const metadata: Metadata = {
  title: "Form responses | Velora",
};

async function FormResponsesContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!formIdSchema.safeParse(id).success) {
    notFound();
  }

  const user = await getDashboardUser();
  const form = await getUserForm(user.id, id);

  if (!form) {
    notFound();
  }

  const [{ responses, total, failed }, viewCounts] = await Promise.all([
    getFormResponses(form.id),
    getViewCounts(user.id),
  ]);

  const views = viewCounts ? (viewCounts.byForm[form.id] ?? 0) : null;
  const rate = views === null ? null : getCompletionRate(total, views);
  const published = form.status === "published";

  return (
    <section>
      {/* جدول‌های پهن توی کاغذ افقی بهتر جا می‌شن */}
      {form.fields.length > 4 && (
        <style>{"@media print { @page { size: landscape; } }"}</style>
      )}

      <Link
        href="/dashboard/responses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline print:hidden">
        <ArrowLeft size={15} aria-hidden="true" />
        Responses
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="break-words font-display text-4xl text-wine">
            {form.title}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {failed
              ? "Responses couldn't be loaded."
              : [
                  `${total} ${total === 1 ? "response" : "responses"}`,
                  views !== null &&
                    `${views} ${views === 1 ? "view" : "views"}`,
                  rate !== null && `${rate}% completion`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <PrintButton disabled={responses.length === 0} />

          <ExportCsvButton
            title={form.title}
            fields={form.fields}
            responses={responses}
          />
        </div>
      </div>

      {failed ? (
        <div
          role="alert"
          className="mt-8 flex items-start gap-3 rounded-2xl border border-error/20 bg-error/5 p-5 text-sm text-error">
          <TriangleAlert
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            We couldn&apos;t load the responses for this form. Refresh the page
            to try again.
          </p>
        </div>
      ) : responses.length === 0 ? (
        <div className="mt-8 grid min-h-[280px] place-items-center rounded-[28px] border border-[#ead6db] bg-white/75 p-8 text-center">
          <div>
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-blush text-burgundy">
              <Inbox size={30} aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl text-wine">
              No responses yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              {published ? (
                <>
                  Share your form link{" "}
                  <code dir="ltr" className="text-wine">
                    /f/{form.slug}
                  </code>{" "}
                  and answers will show up here.
                </>
              ) : (
                "This form is still a draft. Publish it to start collecting responses."
              )}
            </p>

            {!published && (
              <Link
                href={`/dashboard/forms/${form.id}`}
                className="mt-5 inline-block text-sm font-semibold text-burgundy hover:underline">
                Open the editor
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          <ResponsesTable
            formId={form.id}
            fields={form.fields}
            responses={responses}
          />

          {total > RESPONSES_PAGE_LIMIT && (
            <p className="text-xs text-muted">
              Showing the latest {RESPONSES_PAGE_LIMIT} of {total} responses.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default function FormResponsesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6 text-sm text-muted">
          Loading responses…
        </p>
      }>
      <FormResponsesContent params={params} />
    </Suspense>
  );
}