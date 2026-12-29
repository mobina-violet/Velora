import Link from "next/link";
import { FileText, Pencil } from "lucide-react";

import { getThemeColor } from "../lib/form-themes";

import type { FormSummary } from "../types";

import { DeleteFormButton } from "./delete-form-button";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

export function FormCard({ form }: { form: FormSummary }) {
  const published = form.status === "published";
  const fieldCount = Array.isArray(form.fields) ? form.fields.length : 0;
  const updated = formatDate(form.updated_at);
  const editHref = `/dashboard/forms/${form.id}`;

  return (
    <article
      className="
        flex min-w-0 flex-col rounded-2xl border border-[#ead6db]
        bg-white/75 p-5 shadow-[0_5px_20px_rgba(128,38,60,0.04)]
      "
    >
      <div className="flex items-start justify-between gap-3">
        <span
          data-theme={form.theme}
          style={{ backgroundColor: getThemeColor(form.theme) }}
          className="grid size-10 shrink-0 place-items-center rounded-xl text-white"
        >
          <FileText size={20} aria-hidden="true" />
        </span>

        <span
          className={
            published
              ? "rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success"
              : "rounded-full bg-blush px-3 py-1 text-xs font-medium text-wine"
          }
        >
          {published ? "Published" : "Draft"}
        </span>
      </div>

      <h2 className="mt-4 break-words font-display text-2xl text-wine">
        <Link href={editHref} className="hover:text-burgundy hover:underline">
          {form.title}
        </Link>
      </h2>

      {form.description && (
        <p className="mt-1 line-clamp-2 text-sm text-muted">
          {form.description}
        </p>
      )}

      <p className="mt-3 text-xs text-muted">
        {fieldCount} {fieldCount === 1 ? "field" : "fields"}
        {updated && ` · Updated ${updated}`}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ead6db] pt-3">
        <Link
          href={editHref}
          aria-label={`Edit ${form.title}`}
          className="
            inline-flex items-center gap-1.5 rounded-full
            px-3 py-2 text-xs font-medium text-burgundy
            transition-colors hover:bg-blush/60
            focus-visible:outline-2 focus-visible:outline-burgundy
          "
        >
          <Pencil size={15} aria-hidden="true" />
          Edit
        </Link>

        <DeleteFormButton formId={form.id} title={form.title} />
      </div>
    </article>
  );
}