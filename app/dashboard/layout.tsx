import { Suspense, type ReactNode } from "react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getDashboardUser } from "@/features/dashboard/server/get-dashboard-user";

async function AuthenticatedDashboardLayout({ children }: { children: ReactNode }) {
  const user = await getDashboardUser();

  return (
    <DashboardShell user={{ name: user.name, email: user.email }}>
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div role="status" className="grid min-h-dvh place-items-center bg-ivory text-sm text-wine">Loading workspace…</div>}>
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  );
}
