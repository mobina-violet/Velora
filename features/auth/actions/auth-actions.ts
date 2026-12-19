"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import {
  loginSchema,
  registerSchema,
} from "../schemas/auth-schema";

type AuthResult = {
  success: boolean;
  message: string;
  redirectTo?: string;
};

// LOGIN

export async function loginAction(
  values: unknown
): Promise<AuthResult> {
  console.log("Login action started");

  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    console.error(
      "Login validation failed:",
      parsed.error.issues.map((issue) => ({
        field: issue.path,
        code: issue.code,
      }))
    );

    return {
      success: false,
      message: "Please check your information.",
    };
  }

  try {
    const supabase = await createClient();

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: parsed.data.email.trim(),
        password: parsed.data.password,
      });

    if (error) {
      console.error("Login error:", {
        code: error.code,
        status: error.status,
      });

      if (error.code === "email_not_confirmed") {
        return {
          success: false,
          message: "Please confirm your email first.",
        };
      }

      return {
        success: false,
        message: "Invalid credentials or unable to sign in.",
      };
    }

    console.log("Login successful");
    console.log("Session exists:", Boolean(data.session));

    revalidatePath("/", "layout");

    return {
      success: true,
      message: "Signed in successfully.",
      redirectTo: "/dashboard",
    };
  } catch (error) {
    console.error(
      "Login exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

// REGISTER

export async function registerAction(
  values: unknown
): Promise<AuthResult> {
  const parsed = registerSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check your information.",
    };
  }

  try {
    const supabase = await createClient();

    const callbackUrl = new URL(
      "/auth/callback",
      process.env.APP_URL
    ).toString();

    const { data, error } =
      await supabase.auth.signUp({
        email: parsed.data.email.trim(),
        password: parsed.data.password,

        options: {
          emailRedirectTo: callbackUrl,

          data: {
            full_name: parsed.data.name.trim(),
          },
        },
      });

    if (error) {
      console.error("Registration error:", error.code);

      return {
        success: false,
        message:
          "Unable to complete registration. Please try again later.",
      };
    }

    if (data.session) {
      revalidatePath("/", "layout");

      return {
        success: true,
        message: "Account created successfully.",
        redirectTo: "/dashboard",
      };
    }

    return {
      success: true,
      message:
        "Check your email for a confirmation link.",
    };
  } catch (error) {
    console.error(
      "Registration exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

// LOGOUT

export async function logoutAction() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut({
    scope: "local",
  });

  if (error) {
    redirect("/auth/error");
  }

  revalidatePath("/", "layout");

  redirect("/login");
}