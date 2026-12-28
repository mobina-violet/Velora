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
function csvCell(value: string, isPlainNumber = false): string {
  const safe =
    !isPlainNumber && /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;

  return `"${safe.replace(/"/g, '""')}"`;
}

// عدد منفی واقعی (مثل -5 یا -3.2) نباید ' بگیره؛ فقط همین الگوی ساده معاف می‌شه.
const PLAIN_NUMBER = /^-?\d+(\.\d+)?$/;

export function buildCsv(fields: FormField[], responses: FormResponse[]): string {
  const header = ["Submitted at (UTC)", ...fields.map((field) => field.label)];

  const lines = [
    header.map((cell) => csvCell(cell)).join(","),
    ...responses.map((response) => {
      const cells = fields.map((field) => {
        const text = formatAnswer(field, response.answers[field.id]);

        return csvCell(text, field.type === "number" && PLAIN_NUMBER.test(text));
      });

      return [csvCell(response.submitted_at), ...cells].join(",");
    }),
  ];

  // BOM اول فایل باعث می‌شه Excel متن فارسی و یونیکد رو درست بخونه.
  return "\uFEFF" + lines.join("\r\n");
}