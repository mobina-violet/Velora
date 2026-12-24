import type { FormField } from "../types";

export type AnswerValue = string | boolean;
export type Answers = Record<string, AnswerValue>;

export type ValidationResult =
  | { ok: true; answers: Answers }
  | { ok: false; errors: Record<string, string> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_SHORT_LENGTH = 500;
const MAX_LONG_LENGTH = 5000;

// هم توی مرورگر (برای ارور لحظه‌ای) و هم توی سرور (برای امنیت) استفاده می‌شه.
// فقط فیلدهای تعریف‌شده‌ی فرم قبول می‌شن؛ هر کلید اضافه نادیده گرفته می‌شه.
export function validateAnswers(
  fields: FormField[],
  raw: unknown
): ValidationResult {
  const input =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  const answers: Answers = {};
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const value = input[field.id];

    if (field.type === "checkbox") {
      const checked = value === true;

      if (field.required && !checked) {
        errors[field.id] = "This box must be checked.";
      }

      answers[field.id] = checked;
      continue;
    }

    const text = typeof value === "string" ? value.trim() : "";

    if (!text) {
      if (field.required) {
        errors[field.id] = "This field is required.";
      }

      answers[field.id] = "";
      continue;
    }

    const maxLength =
      field.type === "textarea" ? MAX_LONG_LENGTH : MAX_SHORT_LENGTH;

    if (text.length > maxLength) {
      errors[field.id] = `Must be ${maxLength} characters or fewer.`;
      continue;
    }

    if (field.type === "email" && !EMAIL_PATTERN.test(text)) {
      errors[field.id] = "Enter a valid email address.";
      continue;
    }

    if (field.type === "number" && !Number.isFinite(Number(text))) {
      errors[field.id] = "Enter a valid number.";
      continue;
    }

    answers[field.id] = text;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, answers };
}