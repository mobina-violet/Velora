// features/dashboard/server/get-dashboard-user.ts
import { cache } from "react";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
};

export const getDashboardUser = cache(async (): Promise<DashboardUser> => {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const email = user.email ?? "";
  const metadataName = user.user_metadata?.full_name;

  const name =
    typeof metadataName === "string" && metadataName.trim()
      ? metadataName.trim()
      : email.split("@")[0] || "Creator";

  return { id: user.id, name, email };
});