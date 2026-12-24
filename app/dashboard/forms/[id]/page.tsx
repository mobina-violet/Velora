import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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