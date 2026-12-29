import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

import { normalizeTheme, type FormThemeId } from "../lib/form-themes";
import { formFieldSchema } from "../schemas/form-schema";

import type { FormField } from "../types";

export type PublicForm = {
  id: string;
  title: string;
  description: string;
  slug: string;
  theme: FormThemeId;
  fields: FormField[];
};

// فقط از طریق تابع امن get_public_form توی دیتابیس می‌خونیم؛
// این تابع فقط فرم‌های published رو برمی‌گردونه و user_id یا تنظیمات داخلی نمی‌ده.
export const getPublicForm = cache(
  async (slug: string): Promise<PublicForm | null> => {
    if (!slug || slug.length > 120) return null;

    const supabase = await createClient();

    const { data, error } = await supabase.rpc("get_public_form", {
      target_slug: slug,
    });

    if (error) {
      console.error("Load public form error:", {
        code: error.code,
        message: error.message,
      });

      return null;
    }

    if (!data || typeof data !== "object") return null;

    const form = data as Record<string, unknown>;

    const fields: FormField[] = Array.isArray(form.fields)
      ? form.fields.filter(
          (field: unknown) => formFieldSchema.safeParse(field).success
        )
      : [];

    return {
      id: String(form.id),
      title: typeof form.title === "string" ? form.title : "",
      description:
        typeof form.description === "string" ? form.description : "",
      slug: String(form.slug),
      theme: normalizeTheme(form.theme),
      fields,
    };
  }
);