"use client";

import { Printer } from "lucide-react";

type PrintButtonProps = {
  label?: string;
  disabled?: boolean;
};

// چاپ از طریق خود مرورگره؛ توی پنجره‌ی چاپ می‌تونی «Save as PDF» رو انتخاب کنی.
export function PrintButton({
  label = "Print / Save as PDF",
  disabled = false,
}: PrintButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      disabled={disabled}
      className="
        flex items-center gap-2 rounded-full
        border border-burgundy/25 bg-white/70 px-5 py-3
        text-sm font-medium text-wine transition-colors
        hover:bg-white disabled:cursor-not-allowed disabled:opacity-50
        print:hidden
      "
    >
      <Printer size={17} aria-hidden="true" />
      {label}
    </button>
  );
}