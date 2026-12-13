
"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../schemas/password-schema";

type PasswordResult = {
  success: boolean;
  message: string;
  redirectTo?: string;
};

// Request password recovery
//بازیابی رمز عبور
export async function forgotPasswordAction(
  values: unknown
): Promise<PasswordResult> {
  const parsed =
    forgotPasswordSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  const genericMessage =
    "If an account exists for this email, you will receive a password reset link.";

  try {
    const supabase = await createClient();

    const redirectTo = new URL(
      "/auth/recovery",
      process.env.APP_URL
    ).toString();

    const { error } =
      await supabase.auth.resetPasswordForEmail(
        parsed.data.email.trim(),
        { redirectTo }
      );

    if (error) {
      console.error(
        "Password recovery error:",
        error.code
      );
    }

    return {
      success: true,
      message: genericMessage,
    };
  } catch {
    return {
      success: true,
      message: genericMessage,
    };
  }
}

// Update password

export async function resetPasswordAction(
  values: unknown
): Promise<PasswordResult> {
  const parsed =
    resetPasswordSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check your new password.",
    };
  }

  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return {
        success: false,
        message:
          "Your session is invalid or expired. Request a new reset link.",
      };
    }

    const { error } =
      await supabase.auth.updateUser({
        password: parsed.data.password,
      });

    if (error) {
      console.error(
        "Password update error:",
        error.code
      );

      return {
        success: false,
        message:
          "Unable to update your password. Try a different password or request a new reset link.",
      };
    }

    const { error: logoutError } =
      await supabase.auth.signOut({
        scope: "local",
      });

    revalidatePath("/", "layout");

    if (logoutError) {
      return {
        success: true,
        message:
          "Password updated. Please sign out before signing in again.",
        redirectTo: "/dashboard",
      };
    }

    return {
      success: true,
      message: "Your password has been updated.",
      redirectTo: "/login",
    };
  } catch {
    return {
      success: false,
      message:
        "Unable to complete the request. Please try again.",
    };
  }
}
