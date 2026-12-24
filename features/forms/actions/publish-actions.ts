"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

import { formIdSchema } from "../schemas/form-schema";

import type { FormActionResult } from "../types";

const statusSchema = z.object({
  id: formIdSchema,
  status: z.enum(["draft", "published"]),
});

export async function setFormStatusAction(
  values: unknown
): Promise<FormActionResult> {
  const parsed = statusSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: "Invalid request." };
  }

  const { id, status } = parsed.data;

  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return {
        success: false,
        message: "Your session has expired. Please sign in again.",
      };
    }

    const { data: form, error: readError } = await supabase
      .from("forms")
      .select("slug, fields")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (readError) {
      console.error("Read form for status error:", {
        code: readError.code,
        message: readError.message,
      });

      return { success: false, message: "Unable to update the form. Please try again." };
    }

    if (!form) {
      return { success: false, message: "Form not found." };
    }

    const fieldCount = Array.isArray(form.fields) ? form.fields.length : 0;

    // فرم خالی منتشر نمی‌شه، چون بازدیدکننده چیزی برای پر کردن نداره.
    if (status === "published" && fieldCount === 0) {
      return {
        success: false,
        message: "Add at least one field and save before publishing.",
      };
    }

    const { error } = await supabase
      .from("forms")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      console.error("Set form status error:", {
        code: error.code,
        message: error.message,
      });

      return { success: false, message: "Unable to update the form. Please try again." };
    }

    revalidatePath("/dashboard/forms");
    revalidatePath(`/dashboard/forms/${id}`);
    revalidatePath(`/f/${form.slug}`);

    return {
      success: true,
      message:
        status === "published"
          ? "Your form is live."
          : "Your form is back to draft.",
      formId: id,
    };
  } catch (error) {
    console.error(
      "Set form status exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return { success: false, message: "Something went wrong. Please try again." };
  }
}