import {
  fieldLabels,
  type FormField,
} from "@/features/landing/components/builder/builder-model";

type PrintableFormProps = {
  title: string;
  description: string | null;
  fields: FormField[];
};

// خطوط خالی برای نوشتن با دست.
function WritingLines({ count }: { count: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="h-9 border-b border-neutral-500" />
      ))}
    </div>
  );
}

function PrintableField({ field }: { field: FormField }) {
  const label = field.label.trim() || fieldLabels[field.type];

  if (field.type === "checkbox") {
    return (
      <div className="flex items-start gap-3 break-inside-avoid">
        <span
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 border-2 border-neutral-700"
        />
        <p className="text-base text-neutral-900">
          {label}
          {field.required && <span className="ml-1">*</span>}
        </p>
      </div>
    );
  }

  return (
    <div className="break-inside-avoid">
      <p className="text-base font-medium text-neutral-900">
        {label}
        {field.required && <span className="ml-1">*</span>}
      </p>

      <WritingLines count={field.type === "textarea" ? 4 : 1} />
    </div>
  );
}

export function PrintableForm({
  title,
  description,
  fields,
}: PrintableFormProps) {
  const hasRequired = fields.some((field) => field.required);

  return (
    <article
      aria-label="Printable form"
      className="
        mx-auto max-w-3xl rounded-[28px] border border-[#ead6db]
        bg-white p-8 text-neutral-900 sm:p-12
        print:max-w-none print:rounded-none print:border-0 print:p-0
      "
    >
      <header className="border-b-2 border-neutral-800 pb-5">
        <h1 className="break-words font-display text-4xl text-neutral-900">
          {title}
        </h1>

        {description && (
          <p className="mt-3 whitespace-pre-wrap text-base leading-7 text-neutral-700">
            {description}
          </p>
        )}
      </header>

      <div className="mt-8 space-y-7">
        {fields.map((field) => (
          <PrintableField key={field.id} field={field} />
        ))}
      </div>

      {hasRequired && (
        <p className="mt-10 text-sm text-neutral-600">* Required</p>
      )}
    </article>
  );
}