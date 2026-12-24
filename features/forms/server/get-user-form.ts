import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

import { formFieldSchema } from "../schemas/form-schema";

import type { FormField, FormStatus, FormSummary } from "../types";

export const getUserForm = cache(
  async (userId: string, formId: string): Promise<FormSummary | null> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("forms")
      .select(
        "id, title, description, slug, status, fields, created_at, updated_at"
      )
      .eq("id", formId)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("Load form error:", {
        code: error.code,
        message: error.message,
      });

      return null;
    }

    if (!data) return null;

    // اگه چیزی توی ستون fields خراب بود، فقط فیلدهای سالم رو نگه می‌داریم.
    const fields: FormField[] = Array.isArray(data.fields)
      ? data.fields.filter(
          (field: unknown) => formFieldSchema.safeParse(field).success
        )
      : [];

    return {
      id: data.id,
      title: data.title,
      description: data.description ?? null,
      slug: data.slug,
      status: data.status as FormStatus,
      fields,
      created_at: data.created_at,
      updated_at: data.updated_at,
    };
  }
);