import { Suspense } from "react";
import type { Metadata } from "next";
import { FileText, Plus } from "lucide-react";

import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";

export const metadata: Metadata = {
  title: "My forms | Velora",
};

async function FormsContent() {
  await getDashboardUser();

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-wine">My forms</h1>
          <p className="mt-2 text-sm text-muted">Manage your saved and published forms.</p>
        </div>
        <button type="button" disabled title="Form creation is coming soon" className="flex cursor-not-allowed items-center gap-2 rounded-full bg-burgundy/45 px-5 py-3 text-sm font-medium text-white">
          <Plus size={18} aria-hidden="true" /> Create form
        </button>
      </div>

      <div className="mt-8 grid min-h-[320px] place-items-center rounded-[28px] border border-[#ead6db] bg-white/75 p-8 text-center">
        <div>
          <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-blush text-burgundy">
            <FileText size={30} aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl text-wine">Form storage is not connected yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
            Your personal forms will be displayed here after the database and creation flow are implemented.
          </p>
        </div>
      </div>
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
