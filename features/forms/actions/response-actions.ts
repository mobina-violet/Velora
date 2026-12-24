"use server";

import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

import { validateAnswers } from "../lib/validate-answers";
import { getPublicForm } from "../server/get-public-form";

export type SubmitResponseResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

const submitSchema = z.object({
  slug: z.string().min(1).max(120),
  answers: z.record(z.string(), z.unknown()),
  // honeypot: آدم‌ها این فیلد رو نمی‌بینن و خالی می‌ذارن؛ ربات‌ها پرش می‌کنن.
  website: z.string().optional(),
});

const MAX_PAYLOAD_LENGTH = 20_000;

export async function submitResponseAction(
  values: unknown
): Promise<SubmitResponseResult> {
  const parsed = submitSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: "Something went wrong. Please try again." };
  }

  const { slug, answers, website } = parsed.data;

  // ربات گرفتیم؛ ولی بهش نمی‌گیم که شناسایی شده.
  if (website && website.trim() !== "") {
    return { success: true, message: "Thank you! Your response has been recorded." };
  }

  try {
    const form = await getPublicForm(slug);

    if (!form) {
      return {
        success: false,
        message: "This form is no longer accepting responses.",
      };
    }

    const result = validateAnswers(form.fields, answers);

    if (!result.ok) {
      return {
        success: false,
        message: "Please fix the highlighted fields.",
        errors: result.errors,
      };
    }

    if (JSON.stringify(result.answers).length > MAX_PAYLOAD_LENGTH) {
      return { success: false, message: "Your response is too long." };
    }

    const supabase = await createClient();

    // بازدیدکننده اجازه‌ی select نداره، پس بعد از insert چیزی برنمی‌گردونیم.
    const { error } = await supabase.from("form_responses").insert({
      form_id: form.id,
      answers: result.answers,
    });

    if (error) {
      console.error("Submit response error:", {
        code: error.code,
        message: error.message,
      });

      return {
        success: false,
        message:
          error.code === "42501"
            ? "This form is no longer accepting responses."
            : "Unable to submit your response. Please try again.",
      };
    }

    return { success: true, message: "Thank you! Your response has been recorded." };
  } catch (error) {
    console.error(
      "Submit response exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return { success: false, message: "Something went wrong. Please try again." };
  }
}