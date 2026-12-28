import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Inbox, TriangleAlert } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { getFormsWithCounts } from "@/features/responses/server/get-forms-with-counts";

export const metadata: Metadata = {
  title: "Responses | Velora",
};

async function ResponsesContent() {
  const user = await getDashboardUser();
  const { forms, totalResponses, failed } = await getFormsWithCounts(user.id);

  return (
    <section>
      <div>
        <h1 className="font-display text-4xl text-wine">Responses</h1>
        <p className="mt-2 text-sm text-muted">
          {failed
            ? "See what people submitted to your forms."
            : `${totalResponses} ${totalResponses === 1 ? "response" : "responses"} across ${forms.length} ${forms.length === 1 ? "form" : "forms"}.`}
        </p>
      </div>

      {failed ? (
        <div
          role="alert"
          className="mt-8 flex items-start gap-3 rounded-2xl border border-error/20 bg-error/5 p-5 text-sm text-error"
        >
          <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            We couldn&apos;t load your responses. Check that the database
            tables exist, then refresh the page.
          </p>
        </div>
      ) : forms.length === 0 ? (
        <div className="mt-8 grid min-h-[300px] place-items-center rounded-[28px] border border-[#ead6db] bg-white/75 p-8 text-center">
          <div>
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-blush text-burgundy">
              <Inbox size={30} aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl text-wine">
              Nothing to show yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              Create and publish a form, and its responses will appear here.
            </p>
            <Link
              href="/dashboard/forms"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:underline"
            >
              Go to my forms <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <ul className="mt-8 grid gap-3">
          {forms.map((form) => {
            const published = form.status === "published";

            return (
              <li key={form.id}>
                <Link
                  href={`/dashboard/responses/${form.id}`}
                  className="
                    flex flex-wrap items-center justify-between gap-4
                    rounded-2xl border border-[#ead6db] bg-white/75 p-5
                    transition-colors hover:border-rose hover:bg-white
                    focus-visible:outline-2 focus-visible:outline-burgundy
                  "
                >
                  <div className="min-w-0">
                    <h2 className="break-words font-display text-2xl text-wine">
                      {form.title}
                    </h2>

                    <span
                      className={
                        published
                          ? "mt-2 inline-block rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success"
                          : "mt-2 inline-block rounded-full bg-blush px-3 py-1 text-xs font-medium text-wine"
                      }
                    >
                      {published ? "Published" : "Draft"}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-right">
                      <span className="block font-display text-3xl text-wine">
                        {form.responseCount}
                      </span>
                      <span className="text-xs text-muted">
                        {form.responseCount === 1 ? "response" : "responses"}
                      </span>
                    </p>

                    <ArrowUpRight
                      size={20}
                      className="text-burgundy"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default function ResponsesPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6 text-sm text-muted">
          Loading responses…
        </p>
      }
    >
      <ResponsesContent />
    </Suspense>
  );
}