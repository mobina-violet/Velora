import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

import type { FormStatus } from "@/features/forms/types";

export type FormWithResponseCount = {
  id: string;
  title: string;
  slug: string;
  status: FormStatus;
  updated_at: string;
  responseCount: number;
};

type FormsWithCountsResult = {
  forms: FormWithResponseCount[];
  totalResponses: number;
  failed: boolean;
};

type Row = {
  id: string;
  title: string;
  slug: string;
  status: FormStatus;
  updated_at: string;
  form_responses: { count: number }[] | null;
};

export const getFormsWithCounts = cache(
  async (userId: string): Promise<FormsWithCountsResult> => {
    const supabase = await createClient();

    // form_responses(count) تعداد پاسخ هر فرم رو با همون یه query می‌گیره.
    // RLS فقط پاسخ‌های فرم‌های خود کاربر رو می‌شمره.
    const { data, error } = await supabase
      .from("forms")
      .select("id, title, slug, status, updated_at, form_responses(count)")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Load forms with counts error:", {
        code: error.code,
        message: error.message,
      });

      return { forms: [], totalResponses: 0, failed: true };
    }

    const forms = ((data ?? []) as unknown as Row[]).map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      status: row.status,
      updated_at: row.updated_at,
      responseCount: row.form_responses?.[0]?.count ?? 0,
    }));

    return {
      forms,
      totalResponses: forms.reduce((sum, form) => sum + form.responseCount, 0),
      failed: false,
    };
  }
);