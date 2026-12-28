import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";
import { getFormsWithCounts } from "@/features/responses/server/get-forms-with-counts";

export const metadata: Metadata = {
  title: "Dashboard | Velora",
};

async function OverviewContent() {
  const user = await getDashboardUser();
  const { forms, totalResponses, failed } = await getFormsWithCounts(user.id);

  return (
    <DashboardOverview
      name={user.name}
      totalForms={failed ? null : forms.length}
      totalResponses={failed ? null : totalResponses}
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