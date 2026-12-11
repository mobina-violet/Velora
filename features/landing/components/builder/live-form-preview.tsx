
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import {
  fieldLabels,
  type BuilderState,
  type FormField,
} from "./builder-model";

type LiveFormPreviewProps = {
  state: BuilderState;
};

const inputClassName = `
  w-full rounded-xl border border-[#E8D5D9]
  bg-[#FFF8F6] px-4 py-3 text-sm
  text-wine placeholder:text-muted
`;

function PreviewField({ field }: { field: FormField }) {
  const id = `preview-${field.id}`;
  const label = field.label || fieldLabels[field.type];

  if (field.type === "checkbox") {
    return (
      <label
        htmlFor={id}
        className="flex items-center gap-3 text-sm text-wine"
      >
        <input
          id={id}
          type="checkbox"
          required={field.required}
          className="size-4 accent-burgundy"
        />

        {label}

        {field.required && (
          <span className="text-burgundy">*</span>
        )}
      </label>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="
          mb-2 block text-sm font-medium text-wine
        "
      >
        {label}

        {field.required && (
          <span className="ml-1 text-burgundy">*</span>
        )}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          required={field.required}
          placeholder="Your answer..."
          rows={3}
          className={`${inputClassName} resize-y`}
        />
      ) : (
        <input
          id={id}
          type={field.type}
          required={field.required}
          placeholder={
            field.type === "email"
              ? "you@example.com"
              : "Your answer..."
          }
          className={inputClassName}
        />
      )}
    </div>
  );
}

export function LiveFormPreview({
  state,
}: LiveFormPreviewProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="
      mx-auto w-full max-w-md overflow-hidden
      rounded-[24px] border border-white
      bg-white shadow-xl shadow-burgundy/10
    ">
      <div
        style={{ backgroundColor: state.color }}
        className="
          relative flex h-36 items-center overflow-hidden
          px-6 transition-colors duration-300
          motion-reduce:transition-none
        "
      >
        <Image
          src="/images/flowers/blush-lily.webp"
          alt=""
          width={221}
          height={211}
          className="
            absolute -right-6 -top-8
            w-48 rotate-12 object-contain
          "
        />

        <span className="
          relative font-display text-3xl text-white
        ">
          Velora.
        </span>
      </div>

      <form
        onChange={() => setSubmitted(false)}
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-5 p-6"
      >
        <div>
          <h3 className="
            wrap-break-word font-display
            text-3xl text-wine
          ">
            {state.title || "Untitled form"}
          </h3>

          <p className="mt-2 text-sm text-muted">
            We would love to hear from you.
          </p>
        </div>

        {state.fields.length === 0 && (
          <p className="
            rounded-xl border border-dashed
            border-rose bg-ivory p-6
            text-center text-sm text-muted
          ">
            Add a field to start building your form.
          </p>
        )}

        {state.fields.map((field) => (
          <PreviewField
            key={field.id}
            field={field}
          />
        ))}

        <button
          type="submit"
          disabled={state.fields.length === 0}
          style={{ backgroundColor: state.color }}
          className="
            flex w-full items-center justify-center
            gap-2 rounded-xl px-5 py-3.5
            font-medium text-white
            transition-colors duration-300
            disabled:opacity-50
            motion-reduce:transition-none
          "
        >
          Submit
          <ArrowRight size={16} />
        </button>

        <div role="status" className="text-sm text-success">
          {submitted && (
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} />
              Demo completed. No data was saved.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
