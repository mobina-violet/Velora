"use server";

import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

const recordViewSchema = z.object({
  slug: z.string().min(1).max(120),
  visitorId: z.uuid(),
});

// ثبت بازدید نباید هیچ‌وقت صفحه‌ی فرم رو خراب کنه؛
// پس همه‌ی خطاها فقط لاگ می‌شن و چیزی برنمی‌گرده.
export async function recordViewAction(values: unknown): Promise<void> {
  const parsed = recordViewSchema.safeParse(values);

  if (!parsed.success) return;

  try {
    const supabase = await createClient();

    // تابع record_form_view توی دیتابیس چک می‌کنه فرم published باشه
    // و بازدید تکراری همون بازدیدکننده (تا ۳۰ دقیقه) رو دوباره نمی‌شمره.
    const { error } = await supabase.rpc("record_form_view", {
      target_slug: parsed.data.slug,
      visitor: parsed.data.visitorId,
    });

    if (error) {
      console.error("Record view error:", {
        code: error.code,
        message: error.message,
      });
    }
  } catch (error) {
    console.error(
      "Record view exception:",
      error instanceof Error ? error.message : "unknown"
    );
  }
}