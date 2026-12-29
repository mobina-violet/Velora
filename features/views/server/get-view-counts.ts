import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

export type ViewCounts = {
  total: number;
  byForm: Record<string, number>;
};

type Row = {
  id: string;
  form_views: { count: number }[] | null;
};

// جدا از شمارش پاسخ‌ها گرفته می‌شه؛ اگه جدول form_views هنوز نباشه یا خطا بده،
// فقط عدد بازدید «—» می‌شه و بقیه‌ی داشبورد سالم می‌مونه.
export const getViewCounts = cache(
  async (userId: string): Promise<ViewCounts | null> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("forms")
      .select("id, form_views(count)")
      .eq("user_id", userId);

    if (error) {
      console.error("Load view counts error:", {
        code: error.code,
        message: error.message,
      });

      return null;
    }

    const byForm: Record<string, number> = {};
    let total = 0;

    for (const row of (data ?? []) as unknown as Row[]) {
      const count = row.form_views?.[0]?.count ?? 0;

      byForm[row.id] = count;
      total += count;
    }

    return { total, byForm };
  }
);