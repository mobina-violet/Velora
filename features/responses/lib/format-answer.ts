import type { FormField } from "@/features/forms/types";

import type { FormResponse } from "../server/get-form-responses";

// مقدار یک جواب رو برای نمایش توی جدول به متن تبدیل می‌کنه.
export function formatAnswer(field: FormField, value: unknown): string {
  if (field.type === "checkbox") {
    return value === true ? "Yes" : "No";
  }

  if (typeof value === "string" && value.trim() !== "") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);

  return "";
}

// سلولی که با این کاراکترها شروع بشه، توی Excel به‌عنوان فرمول اجرا می‌شه
// (CSV injection). یه ' اولش می‌ذاریم تا فقط متن باشه.
function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;

  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildCsv(fields: FormField[], responses: FormResponse[]): string {
  const header = ["Submitted at (UTC)", ...fields.map((field) => field.label)];

  const rows = responses.map((response) => [
    response.submitted_at,
    ...fields.map((field) => formatAnswer(field, response.answers[field.id])),
  ]);

  const lines = [header, ...rows].map((row) => row.map(csvCell).join(","));

  // BOM اول فایل باعث می‌شه Excel متن فارسی و یونیکد رو درست بخونه.
  return "\uFEFF" + lines.join("\r\n");
}