"use client";

import { Download } from "lucide-react";

import type { FormField } from "@/features/forms/types";

import { buildCsv } from "../lib/format-answer";

import type { FormResponse } from "../server/get-form-responses";

type ExportCsvButtonProps = {
  title: string;
  fields: FormField[];
  responses: FormResponse[];
};

function toFileName(title: string) {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  return `${base || "form"}-responses.csv`;
}

export function ExportCsvButton({
  title,
  fields,
  responses,
}: ExportCsvButtonProps) {
  function handleExport() {
    const blob = new Blob([buildCsv(fields, responses)], {
      type: "text/csv;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = toFileName(title);

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={responses.length === 0}
      className="
        flex items-center gap-2 rounded-full
        border border-burgundy/25 bg-white/70 px-5 py-3
        text-sm font-medium text-wine transition-colors
        hover:bg-white disabled:cursor-not-allowed disabled:opacity-50
      "
    >
      <Download size={17} aria-hidden="true" />
      Export CSV
    </button>
  );
}