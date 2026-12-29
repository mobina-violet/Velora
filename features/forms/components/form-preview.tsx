"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import {
  fieldLabels,
  type FormField,
} from "@/features/landing/components/builder/builder-model";

type FormPreviewProps = {
  title: string;
  description: string;
  fields: FormField[];
  color: string;
};

const inputClassName = `
  w-full rounded-xl border border-[#E8D5D9]
  bg-[#FFF8F6] px-4 py-3 text-sm
  text-wine placeholder:text-muted
`;

function PreviewField({ field }: { field: FormField }) {
  const id = `preview-${field.id}`;
  const label = field.label.trim() || fieldLabels[field.type];

  if (field.type === "checkbox") {
    return (
      <label
        htmlFor={id}
        className="flex items-center gap-3 text-sm text-wine"
      >
        <input id={id} type="checkbox" className="size-4 accent-(--form-accent)" />

        {label}

        {field.required && (
          <span className="text-(--form-accent)">*</span>
        )}
      </label>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-wine"
      >
        {label}

        {field.required && (
          <span className="ml-1 text-(--form-accent)">*</span>
        )}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          rows={3}
          placeholder="Your answer..."
          className={`${inputClassName} resize-y`}
        />
      ) : (
        <input
          id={id}
          type={field.type}
          placeholder={
            field.type === "email" ? "you@example.com" : "Your answer..."
          }
          className={inputClassName}
        />
      )}
    </div>
  );
}

export function FormPreview({
  title,
  description,
  fields,
  color,
}: FormPreviewProps) {
  return (
    <div
      style={{ "--form-accent": color } as CSSProperties}
      className="mx-auto w-full max-w-md overflow-hidden rounded-[24px] border border-white bg-white shadow-xl shadow-burgundy/10"
    >
      <div className="relative flex h-32 items-center overflow-hidden bg-(--form-accent) px-6">
        <Image
          src="/images/flowers/blush-lily.webp"
          alt=""
          width={221}
          height={211}
          className="absolute -right-6 -top-8 w-44 rotate-12 object-contain"
        />

        <span className="relative font-display text-3xl text-white">
          Velora.
        </span>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="space-y-5 p-6"
      >
        <div>
          <h3 className="wrap-break-word font-display text-3xl text-wine">
            {title.trim() || "Untitled form"}
          </h3>

          {description.trim() && (
            <p className="mt-2 whitespace-pre-line text-sm text-muted">
              {description.trim()}
            </p>
          )}
        </div>

        {fields.length === 0 && (
          <p className="rounded-xl border border-dashed border-rose bg-ivory p-6 text-center text-sm text-muted">
            Add a field to start building your form.
          </p>
        )}

        {fields.map((field) => (
          <PreviewField key={field.id} field={field} />
        ))}

        <button
          type="button"
          aria-disabled="true"
          tabIndex={-1}
          className="flex w-full cursor-default items-center justify-center gap-2 rounded-xl bg-(--form-accent) px-5 py-3.5 font-medium text-white opacity-90"
        >
          Submit
          <ArrowRight size={16} aria-hidden="true" />
        </button>

        <p className="text-center text-xs text-muted">
          Preview only. Responses are not collected yet.
        </p>
      </form>
    </div>
  );
}