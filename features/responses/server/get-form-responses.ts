import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

export const RESPONSES_PAGE_LIMIT = 200;

export type FormResponse = {
  id: string;
  answers: Record<string, unknown>;
  submitted_at: string;
};

type FormResponsesResult = {
  responses: FormResponse[];
  total: number;
  failed: boolean;
};

export const getFormResponses = cache(
  async (formId: string): Promise<FormResponsesResult> => {
    const supabase = await createClient();

    // مالکیت فرم قبلاً چک شده؛ RLS هم فقط پاسخ‌های فرم‌های خود کاربر رو برمی‌گردونه.
    const { data, error, count } = await supabase
      .from("form_responses")
      .select("id, answers, submitted_at", { count: "exact" })
      .eq("form_id", formId)
      .order("submitted_at", { ascending: false })
      .limit(RESPONSES_PAGE_LIMIT);

    if (error) {
      console.error("Load responses error:", {
        code: error.code,
        message: error.message,
      });

      return { responses: [], total: 0, failed: true };
    }

    const responses = (data ?? []).map((row) => ({
      id: String(row.id),
      answers:
        row.answers && typeof row.answers === "object" && !Array.isArray(row.answers)
          ? (row.answers as Record<string, unknown>)
          : {},
      submitted_at: String(row.submitted_at),
    }));

    return { responses, total: count ?? responses.length, failed: false };
  }
);