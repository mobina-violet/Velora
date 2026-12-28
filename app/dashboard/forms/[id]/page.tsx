import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Printer } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { FormEditor } from "@/features/forms/components/form-editor";
import { PublishControls } from "@/features/forms/components/publish-controls";
import { formIdSchema } from "@/features/forms/schemas/form-schema";
import { getUserForm } from "@/features/forms/server/get-user-form";

export const metadata: Metadata = {
  title: "Edit form | Velora",
};

async function EditFormContent({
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

  return (
    <div className="space-y-6">
      <PublishControls
        formId={form.id}
        slug={form.slug}
        status={form.status}
        savedFieldCount={form.fields.length}
      />

      <div className="flex justify-end">
        <Link
          href={`/dashboard/forms/${form.id}/print`}
          className="inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:underline"
        >
          <Printer size={16} aria-hidden="true" />
          Print blank form
        </Link>
      </div>

      <FormEditor form={form} />
    </div>
  );
}

export default function EditFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6 text-sm text-muted">
          Loading editor…
        </p>
      }
    >
      <EditFormContent params={params} />
    </Suspense>
  );
}