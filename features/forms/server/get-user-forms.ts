import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

import { normalizeTheme } from "../lib/form-themes";

import type { FormSummary } from "../types";

type UserFormsResult = {
  forms: FormSummary[];
  failed: boolean;
};

export const getUserForms = cache(
  async (userId: string): Promise<UserFormsResult> => {
    const supabase = await createClient();

    // RLS هم فقط فرم‌های خود کاربر رو برمی‌گردونه؛
    // eq("user_id") لایه‌ی دوم محافظته.
    const { data, error } = await supabase
      .from("forms")
      .select(
        "id, title, description, slug, status, theme, fields, created_at, updated_at"
      )
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Load forms error:", {
        code: error.code,
        message: error.message,
      });

      return { forms: [], failed: true };
    }

    return {
      forms: ((data ?? []) as FormSummary[]).map((form) => ({
        ...form,
        theme: normalizeTheme(form.theme),
      })),
      failed: false,
    };
  }
);