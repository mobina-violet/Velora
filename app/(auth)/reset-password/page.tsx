
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { LoaderCircle } from "lucide-react";

import { createClient } from
  "@/lib/supabase/server";

import { ResetPasswordForm } from
  "@/features/auth/components/reset-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Choose a new password for Velora.",
};

async function ResetPasswordContent() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/forgot-password");
  }

  return <ResetPasswordForm />;
}

function ResetPasswordLoading() {
  return (
    <div
      role="status"
      className="
        flex items-center gap-3
        text-sm text-burgundy
      "
    >
      <LoaderCircle
        size={20}
        className="motion-safe:animate-spin"
        aria-hidden="true"
      />

      Verifying your session...
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={<ResetPasswordLoading />}
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
