
"use client";

import {
  useEffect,
  useRef,
} from "react";

import Image from "next/image";

import {
  X,
  ArrowUpRight,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type { FormTemplate } from "./templates-data";

type TemplatePreviewProps = {
  template: FormTemplate | null;
  onClose: () => void;
  onUseTemplate: (template: FormTemplate) => void;
};

export function TemplatePreview({
  template,
  onClose,
  onUseTemplate,
}: TemplatePreviewProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (template && !dialog.open) {
      dialog.showModal();
    }

    if (!template && dialog.open) {
      dialog.close();
    }
  }, [template]);

  function closePreview() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="template-dialog-title"
      className="
        fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-2rem)]
        max-w-4xl overflow-y-auto
        rounded-[30px] border border-border
        bg-ivory p-0 text-wine shadow-2xl
        backdrop:bg-wine/50
        backdrop:backdrop-blur-sm
      "
    >
      {template && (
        <div>
          <div className="
            flex items-center justify-between
            border-b border-border p-5
          ">
            <span className="
              text-sm font-medium text-muted
            ">
              Template preview
            </span>

            <button
              type="button"
              onClick={closePreview}
              aria-label="Close template preview"
              className="
                flex size-10 items-center
                justify-center rounded-full
                bg-blush text-burgundy
                hover:bg-rose/30
              "
            >
              <X size={20} />
            </button>
          </div>

          <div className="
            grid gap-8 p-6
            md:grid-cols-2 md:p-8
          ">
            {/* Template information */}

            <div className="flex flex-col">
              <span className="
                mb-4 w-fit rounded-full
                bg-blush px-3 py-1.5
                text-xs text-burgundy
              ">
                {template.category}
              </span>

              <h2
                id="template-dialog-title"
                className="
                  font-display text-4xl
                  tracking-tight text-wine
                "
              >
                {template.title}
              </h2>

              <p className="
                mt-4 leading-relaxed text-muted
              ">
                {template.description}
              </p>

              <div className="
                mt-6 space-y-3
                text-sm text-wine
              ">
                {[
                  "Fully customizable",
                  "Mobile responsive",
                  "Ready to edit",
                  "No coding required",
                ].map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <Check
                      size={16}
                      className="text-burgundy"
                    />
                    {item}
                  </p>
                ))}
              </div>

              <p className="
                mb-4 mt-8 text-xs text-muted
              ">
                Using this template will replace your
                current playground form.
              </p>

              <Button
                size="lg"
                onClick={() => {
                  closePreview();
                  onUseTemplate(template);
                }}
              >
                Use this template
                <ArrowUpRight size={18} />
              </Button>
            </div>

            {/* Visual form preview */}

            <div className="
              overflow-hidden rounded-2xl
              border border-border bg-white
              shadow-lg
            ">
              <div
                className="
                  relative flex h-32 items-center
                  overflow-hidden px-5
                "
                style={{
                  backgroundColor: template.color,
                }}
              >
                <Image
                  src="/images/flowers/blush-lily.webp"
                  alt=""
                  width={221}
                  height={211}
                  className="
                    absolute -right-8 -top-10
                    w-44 rotate-12 object-contain
                  "
                />

                <span className="
                  relative font-display
                  text-3xl text-white
                ">
                  Velora.
                </span>
              </div>

              <div className="space-y-4 p-5">
                <h3 className="
                  font-display text-2xl text-wine
                ">
                  {template.title}
                </h3>

                {template.fields.map((field, index) => {
                  const id = `template-field-${index}`;

                  if (field.type === "checkbox") {
                    return (
                      <label
                        key={id}
                        className="
                          flex items-center gap-2
                          text-sm
                        "
                      >
                        <input
                          type="checkbox"
                          className="accent-burgundy"
                        />
                        {field.label}
                      </label>
                    );
                  }

                  return (
                    <div key={id}>
                      <label
                        htmlFor={id}
                        className="
                          mb-2 block text-xs
                          font-medium
                        "
                      >
                        {field.label}
                        {field.required && " *"}
                      </label>

                      {field.type === "textarea" ? (
                        <textarea
                          id={id}
                          rows={3}
                          placeholder="Your answer..."
                          className="
                            w-full rounded-lg border
                            border-border bg-ivory
                            p-3 text-sm
                          "
                        />
                      ) : (
                        <input
                          id={id}
                          type={field.type}
                          placeholder="Your answer..."
                          className="
                            w-full rounded-lg border
                            border-border bg-ivory
                            p-3 text-sm
                          "
                        />
                      )}
                    </div>
                  );
                })}

                <div
                  className="
                    rounded-lg py-3 text-center
                    text-sm text-white
                  "
                  style={{
                    backgroundColor: template.color,
                  }}
                >
                  Submit preview
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
