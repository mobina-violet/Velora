import { Suspense } from "react";
import type { Metadata } from "next";
import { FileText } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { CreateFormButton } from "@/features/forms/components/create-form-button";
import { FormCard } from "@/features/forms/components/form-card";
import { getUserForms } from "@/features/forms/server/get-user-forms";

export const metadata: Metadata = {
  title: "My forms",
};

async function FormsContent() {
  const user = await getDashboardUser();
  const { forms, failed } = await getUserForms(user.id);

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-wine">My forms</h1>
          <p className="mt-2 text-sm text-muted">Manage your saved and published forms.</p>
        </div>
        <CreateFormButton />
      </div>

      {failed ? (
        <p role="alert" className="mt-8 text-sm text-error">
          Could not load your forms. Please refresh the page.
        </p>
      ) : forms.length === 0 ? (
        <div className="mt-8 grid min-h-[320px] place-items-center rounded-[28px] border border-[#ead6db] bg-white/75 p-8 text-center">
          <div>
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-blush text-burgundy">
              <FileText size={30} aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl text-wine">No forms yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              Create your first form to get started.
            </p>
          </div>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {forms.map((form) => (
            <li key={form.id} className="grid">
              <FormCard form={form} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function FormsPage() {
  return (
    <Suspense fallback={<p role="status" className="p-6 text-sm text-muted">Loading forms…</p>}>
      <FormsContent />
    </Suspense>
  );
}