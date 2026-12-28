import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { formIdSchema } from "@/features/forms/schemas/form-schema";
import { getUserForm } from "@/features/forms/server/get-user-form";
import { PrintButton } from "@/features/print/components/print-button";
import { PrintableForm } from "@/features/print/components/printable-form";

export const metadata: Metadata = {
  title: "Print form | Velora",
};

async function PrintFormContent({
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

  const hasFields = form.fields.length > 0;

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <Link
            href={`/dashboard/forms/${form.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to editor
          </Link>

          <p className="mt-2 text-sm text-muted">
            This is the last saved version of your form. In the print window,
            choose &quot;Save as PDF&quot; to get a file.
          </p>
        </div>

        <PrintButton label="Print blank form" disabled={!hasFields} />
      </div>

      {hasFields ? (
        <PrintableForm
          title={form.title}
          description={form.description}
          fields={form.fields}
        />
      ) : (
        <p
          role="status"
          className="rounded-2xl border border-[#ead6db] bg-white/75 p-6 text-sm text-muted print:hidden"
        >
          This form has no saved fields yet. Add some in the editor and save,
          then come back to print it.
        </p>
      )}
    </section>
  );
}

export default function PrintFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6 text-sm text-muted">
          Loading form…
        </p>
      }
    >
      <PrintFormContent params={params} />
    </Suspense>
  );
}