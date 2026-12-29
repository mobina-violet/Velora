"use client";

import {
  useState,
  useTransition,
  type CSSProperties,
  type FormEvent,
} from "react";

import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

import { submitResponseAction } from "../actions/response-actions";
import { getThemeColor } from "../lib/form-themes";
import { validateAnswers, type Answers } from "../lib/validate-answers";

import type { PublicForm as PublicFormData } from "../server/get-public-form";
import type { FormField } from "../types";

const inputClassName = `
  w-full rounded-xl border bg-[#FFF8F6] px-4 py-3 text-sm
  text-wine placeholder:text-muted/70
  focus:border-(--form-accent) focus:outline-none
  focus:ring-2 focus:ring-(--form-accent)/20
`;

type Values = Record<string, string | boolean>;

function FieldInput({
  field,
  value,
  error,
  onChange,
}: {
  field: FormField;
  value: string | boolean | undefined;
  error?: string;
  onChange: (value: string | boolean) => void;
}) {
  const id = `field-${field.id}`;
  const errorId = `${id}-error`;
  const label = field.label.trim();

  const borderClass = error ? "border-error" : "border-[#E8D5D9]";

  const errorMessage = error && (
    <p id={errorId} role="alert" className="mt-2 text-xs text-error">
      {error}
    </p>
  );

  if (field.type === "checkbox") {
    return (
      <div>
        <label htmlFor={id} className="flex items-start gap-3 text-sm text-wine">
          <input
            id={id}
            type="checkbox"
            checked={value === true}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => onChange(event.target.checked)}
            className="mt-0.5 size-4 accent-(--form-accent)"
          />

          <span>
            {label}
            {field.required && (
              <span className="ml-1 text-(--form-accent)">*</span>
            )}
          </span>
        </label>

        {errorMessage}
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-wine">
        {label}
        {field.required && (
          <span className="ml-1 text-(--form-accent)">*</span>
        )}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          rows={4}
          value={typeof value === "string" ? value : ""}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClassName} resize-y ${borderClass}`}
        />
      ) : (
        <input
          id={id}
          type={field.type}
          value={typeof value === "string" ? value : ""}
          inputMode={field.type === "number" ? "decimal" : undefined}
          step={field.type === "number" ? "any" : undefined}
          autoComplete={field.type === "email" ? "email" : "off"}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClassName} ${borderClass}`}
        />
      )}

      {errorMessage}
    </div>
  );
}

export function PublicForm({ form }: { form: PublicFormData }) {
  const [values, setValues] = useState<Values>({});
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pending, startTransition] = useTransition();

  function setValue(fieldId: string, value: string | boolean) {
    setValues((previous) => ({ ...previous, [fieldId]: value }));

    if (errors[fieldId]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[fieldId];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const result = validateAnswers(form.fields, values);

    if (!result.ok) {
      setErrors(result.errors);
      setFormError("Please fix the highlighted fields.");
      return;
    }

    setErrors({});

    const answers: Answers = result.answers;

    startTransition(async () => {
      const response = await submitResponseAction({
        slug: form.slug,
        answers,
        website: honeypot,
      });

      if (!response.success) {
        setErrors(response.errors ?? {});
        setFormError(response.message);
        return;
      }

      setSubmitted(true);
    });
  }

  function resetForm() {
    setValues({});
    setErrors({});
    setFormError(null);
    setHoneypot("");
    setSubmitted(false);
  }

  const themeStyle = {
    "--form-accent": getThemeColor(form.theme),
  } as CSSProperties;

  if (submitted) {
    return (
      <div role="status" style={themeStyle} className="p-8 text-center sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-success/10 text-success">
          <CircleCheck size={28} aria-hidden="true" />
        </span>

        <h2 className="mt-5 font-display text-3xl text-wine">Thank you!</h2>

        <p className="mt-2 text-sm text-muted">
          Your response has been recorded.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="mt-6 rounded-full border border-(--form-accent)/30 px-5 py-2.5 text-sm font-medium text-wine transition-colors hover:bg-blush/50"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={themeStyle}
      className="space-y-5 p-6 sm:p-8"
    >
      <div>
        <h1 className="wrap-break-word font-display text-4xl leading-tight text-wine">
          {form.title}
        </h1>

        {form.description && (
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
            {form.description}
          </p>
        )}
      </div>

      {/* honeypot: برای آدم‌ها نامرئیه */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Leave this field empty</label>

        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {form.fields.map((field) => (
        <FieldInput
          key={field.id}
          field={field}
          value={values[field.id]}
          error={errors[field.id]}
          onChange={(value) => setValue(field.id, value)}
        />
      ))}

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-error/20 bg-error/5 p-4 text-sm text-error"
        >
          <CircleAlert size={18} className="shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="
          flex w-full items-center justify-center gap-2 rounded-xl
          bg-(--form-accent) px-5 py-3.5
          font-medium text-white transition hover:opacity-90
          disabled:cursor-not-allowed disabled:opacity-60
        "
      >
        {pending ? (
          <>
            <LoaderCircle
              size={17}
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
            Submitting...
          </>
        ) : (
          <>
            Submit
            <ArrowRight size={16} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}