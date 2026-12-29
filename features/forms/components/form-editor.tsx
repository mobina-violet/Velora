"use client";

import {
  useEffect,
  useReducer,
  useState,
  useTransition,
} from "react";
import Link from "next/link";

import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";

import {
  AlignLeft,
  ArrowLeft,
  Check,
  CircleAlert,
  CircleCheck,
  Eye,
  Hash,
  LoaderCircle,
  Mail,
  Plus,
  Save,
  SquareCheck,
  Type,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  builderReducer,
  fieldLabels,
  type BuilderState,
  type FieldType,
} from "@/features/landing/components/builder/builder-model";
import { SortableField } from "@/features/landing/components/builder/sortable-field";

import { updateFormAction } from "../actions/forms-actions";
import {
  FORM_THEMES,
  getThemeColor,
  type FormThemeId,
} from "../lib/form-themes";
import { MAX_FORM_FIELDS, updateFormSchema } from "../schemas/form-schema";

import type { FormSummary } from "../types";

import { FormPreview } from "./form-preview";

const fieldOptions = [
  { type: "text", icon: Type },
  { type: "email", icon: Mail },
  { type: "number", icon: Hash },
  { type: "textarea", icon: AlignLeft },
  { type: "checkbox", icon: SquareCheck },
] as const;

type Notice = { type: "success" | "error"; text: string };

function snapshot(
  title: string,
  description: string,
  theme: FormThemeId,
  fields: BuilderState["fields"]
) {
  return JSON.stringify({ title, description, theme, fields });
}

export function FormEditor({ form }: { form: FormSummary }) {
  const [state, dispatch] = useReducer(
    builderReducer,
    form,
    (initial): BuilderState => ({
      title: initial.title,
      color: "#80263C",
      revision: 0,
      fields: initial.fields,
    })
  );

  const [description, setDescription] = useState(form.description ?? "");
  const [theme, setTheme] = useState<FormThemeId>(form.theme);
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    snapshot(form.title, form.description ?? "", form.theme, form.fields)
  );
  const [notice, setNotice] = useState<Notice | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty =
    snapshot(state.title, description, theme, state.fields) !== savedSnapshot;

  const atLimit = state.fields.length >= MAX_FORM_FIELDS;

  // قبل از بستن تب یا ریفرش، اگه تغییر ذخیره‌نشده هست هشدار بده.
  useEffect(() => {
    if (!dirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [dirty]);

  function addField(type: FieldType) {
    if (atLimit) return;

    setNotice(null);

    dispatch({
      type: "ADD_FIELD",
      field: {
        id: crypto.randomUUID(),
        type,
        label: fieldLabels[type],
        required: false,
      },
    });
  }

  function handleSave() {
    setNotice(null);

    const parsed = updateFormSchema.safeParse({
      id: form.id,
      title: state.title,
      description,
      theme,
      fields: state.fields,
    });

    if (!parsed.success) {
      setNotice({
        type: "error",
        text: parsed.error.issues[0]?.message ?? "Please check your form.",
      });
      return;
    }

    const savingSnapshot = snapshot(
      state.title,
      description,
      theme,
      state.fields
    );

    startTransition(async () => {
      const result = await updateFormAction(parsed.data);

      if (!result.success) {
        setNotice({ type: "error", text: result.message });
        return;
      }

      setSavedSnapshot(savingSnapshot);
      setNotice({ type: "success", text: result.message });
    });
  }

  const published = form.status === "published";

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            href="/dashboard/forms"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            My forms
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl text-wine">Edit form</h1>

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
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={pending || !dirty}
            className="
              flex items-center gap-2 rounded-full
              bg-linear-to-r from-burgundy to-wine
              px-6 py-3 text-sm font-medium text-white
              shadow-md transition hover:opacity-90
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            {pending ? (
              <>
                <LoaderCircle
                  size={17}
                  className="motion-safe:animate-spin"
                  aria-hidden="true"
                />
                Saving...
              </>
            ) : (
              <>
                <Save size={17} aria-hidden="true" />
                Save changes
              </>
            )}
          </button>

          <p className="text-xs text-muted" aria-live="polite">
            {dirty ? "You have unsaved changes." : "Everything is saved."}
          </p>
        </div>
      </div>

      {notice && (
        <div
          role={notice.type === "error" ? "alert" : "status"}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            notice.type === "success"
              ? "border-success/25 bg-success/5 text-success"
              : "border-error/20 bg-error/5 text-error"
          }`}
        >
          {notice.type === "success" ? (
            <CircleCheck size={18} className="shrink-0" aria-hidden="true" />
          ) : (
            <CircleAlert size={18} className="shrink-0" aria-hidden="true" />
          )}

          <span>{notice.text}</span>
        </div>
      )}

      <div className="grid min-w-0 gap-6 xl:grid-cols-2">
        {/* Editor */}

        <section
          aria-label="Form editor"
          className="min-w-0 rounded-[26px] border border-[#ead6db] bg-white/75 p-5 sm:p-6"
        >
          <label
            htmlFor="form-title"
            className="mb-2 block text-sm font-medium text-wine"
          >
            Form title
          </label>

          <Input
            id="form-title"
            type="text"
            maxLength={80}
            value={state.title}
            onChange={(event) =>
              dispatch({ type: "UPDATE_TITLE", title: event.target.value })
            }
          />

          <label
            htmlFor="form-description"
            className="mb-2 mt-5 block text-sm font-medium text-wine"
          >
            Description
            <span className="ml-2 text-xs font-normal text-muted">
              Optional
            </span>
          </label>

          <textarea
            id="form-description"
            rows={3}
            maxLength={300}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Tell people what this form is for."
            className="
              w-full resize-y rounded-xl border border-border
              bg-white px-4 py-3 text-sm text-wine
              placeholder:text-muted/70
              focus:border-burgundy focus:outline-none
              focus:ring-2 focus:ring-burgundy/15
            "
          />

          {/* Color */}

          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-medium text-wine">
              Color
            </legend>

            <div className="flex flex-wrap gap-2">
              {FORM_THEMES.map((option) => {
                const selected = theme === option.id;

                return (
                  <label key={option.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="form-theme"
                      value={option.id}
                      checked={selected}
                      onChange={() => setTheme(option.id)}
                      className="peer sr-only"
                    />

                    <span
                      className="
                        flex items-center gap-2 rounded-full
                        border border-border bg-white py-2 pl-2 pr-4
                        text-xs font-medium text-wine transition-colors
                        hover:border-rose
                        peer-checked:border-wine peer-checked:bg-blush/50
                        peer-focus-visible:outline-2
                        peer-focus-visible:outline-offset-2
                        peer-focus-visible:outline-burgundy
                      "
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-6 place-items-center rounded-full text-white"
                        style={{ backgroundColor: option.color }}
                      >
                        {selected && <Check size={14} />}
                      </span>

                      {option.name}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Add elements */}

          <div className="mt-6 border-t border-border pt-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-wine">Add a field</h2>

              <span className="text-xs text-muted" aria-live="polite">
                {state.fields.length} / {MAX_FORM_FIELDS} fields
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {fieldOptions.map(({ type, icon: Icon }) => (
                <button
                  key={type}
                  type="button"
                  disabled={atLimit}
                  onClick={() => addField(type)}
                  className="
                    flex items-center gap-2 rounded-full
                    border border-border bg-white px-4 py-2.5
                    text-xs font-medium text-wine transition-colors
                    hover:border-rose hover:bg-blush/50
                    disabled:cursor-not-allowed disabled:opacity-40
                  "
                >
                  <Icon
                    size={15}
                    className="text-burgundy"
                    aria-hidden="true"
                  />
                  {fieldLabels[type]}
                  <Plus
                    size={13}
                    className="text-burgundy"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Fields with drag and drop */}

          <div className="mt-5">
            <DragDropProvider
              onDragEnd={(event) => {
                if (event.canceled) return;

                dispatch({
                  type: "REORDER_FIELDS",
                  fields: move(state.fields, event),
                });
              }}
            >
              <div className="space-y-3">
                {state.fields.map((field, index) => (
                  <SortableField
                    key={field.id}
                    field={field}
                    index={index}
                    dispatch={dispatch}
                  />
                ))}
              </div>
            </DragDropProvider>

            {state.fields.length === 0 && (
              <div className="rounded-2xl border border-dashed border-rose p-8 text-center text-sm text-muted">
                Your form is empty. Add your first field above.
              </div>
            )}
          </div>
        </section>

        {/* Live preview */}

        <section
          aria-label="Live preview"
          className="min-w-0 self-start rounded-[26px] border border-[#ead6db] bg-blush/40 p-5 sm:p-7 xl:sticky xl:top-6"
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-medium text-wine">
              <Eye size={17} aria-hidden="true" />
              Live preview
            </span>
          </div>

          <FormPreview
            title={state.title}
            description={description}
            fields={state.fields}
            color={getThemeColor(theme)}
          />
        </section>
      </div>
    </div>
  );
}