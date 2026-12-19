import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";

export const metadata: Metadata = {
  title: "Dashboard | Velora",
};

async function OverviewContent() {
  const user = await getDashboardUser();

  return <DashboardOverview name={user.name} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p role="status" className="p-6 text-sm text-muted">Loading dashboard…</p>}>
      <OverviewContent />
    </Suspense>
  );
}
