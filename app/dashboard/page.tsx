import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { getFormsWithCounts } from "@/features/responses/server/get-forms-with-counts";
import { getCompletionRate } from "@/features/views/lib/completion-rate";
import { getViewCounts } from "@/features/views/server/get-view-counts";

export const metadata: Metadata = {
  title: "Dashboard | Velora",
};

async function OverviewContent() {
  const user = await getDashboardUser();

  const [{ forms, totalResponses, failed }, views] = await Promise.all([
    getFormsWithCounts(user.id),
    getViewCounts(user.id),
  ]);

  return (
    <DashboardOverview
      name={user.name}
      totalForms={failed ? null : forms.length}
      totalResponses={failed ? null : totalResponses}
      totalViews={views ? views.total : null}
      completionRate={
        failed || !views ? null : getCompletionRate(totalResponses, views.total)
      }
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p role="status" className="p-6 text-sm text-muted">Loading dashboard…</p>}>
      <OverviewContent />
    </Suspense>
  );
}