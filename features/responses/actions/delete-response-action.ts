"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

import { formIdSchema } from "@/features/forms/schemas/form-schema";

const responseIdSchema = z.uuid({ error: "Invalid response." });

export type DeleteResponseResult = {
  success: boolean;
  message: string;
};

export async function deleteResponseAction(
  formId: unknown,
  responseId: unknown
): Promise<DeleteResponseResult> {
  const parsedFormId = formIdSchema.safeParse(formId);
  const parsedResponseId = responseIdSchema.safeParse(responseId);

  if (!parsedFormId.success || !parsedResponseId.success) {
    return { success: false, message: "Invalid response." };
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
        message: "Your session has expired. Please sign in again.",
      };
    }

    // مالکیت رو خود RLS چک می‌کنه (policy مخصوص DELETE روی form_responses)؛
    // اگه فرم مال این کاربر نباشه، هیچ ردیفی پاک نمی‌شه.
    const { data, error } = await supabase
      .from("form_responses")
      .delete()
      .eq("id", parsedResponseId.data)
      .eq("form_id", parsedFormId.data)
      .select("id");

    if (error) {
      console.error("Delete response error:", {
        code: error.code,
        message: error.message,
      });

      return {
        success: false,
        message: "Unable to delete the response. Please try again.",
      };
    }

    if (!data || data.length === 0) {
      return {
        success: false,
        message: "Response not found or already deleted.",
      };
    }

    revalidatePath(`/dashboard/responses/${parsedFormId.data}`);
    revalidatePath("/dashboard/responses");
    revalidatePath("/dashboard");

    return { success: true, message: "Response deleted." };
  } catch (error) {
    console.error(
      "Delete response exception:",
      error instanceof Error ? error.message : "unknown"
    );

    return {
      success: false,
      message: "Unable to delete the response. Please try again.",
    };
  }
}