
"use client";

import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";

import {
  Type,
  Mail,
  Hash,
  AlignLeft,
  SquareCheck,
  Plus,
  RotateCcw,
  Check,
  Eye,
  Layers3,
  Palette,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  useBuilderState,
  useBuilderDispatch,
} from "./builder-context";

import {
  fieldLabels,
  type FieldType,
} from "./builder-model";

import { SortableField } from "./sortable-field";
import { LiveFormPreview } from "./live-form-preview";

const fieldOptions = [
  { type: "text", icon: Type },
  { type: "email", icon: Mail },
  { type: "number", icon: Hash },
  { type: "textarea", icon: AlignLeft },
  { type: "checkbox", icon: SquareCheck },
] as const;

const themes = [
  { name: "Burgundy", color: "#80263C" },
  { name: "Rose", color: "#A83E5A" },
  { name: "Forest", color: "#316B5D" },
  { name: "Cobalt", color: "#3454B5" },
];

const MAX_FIELDS = 8;

export function BuilderDemo() {
  const state = useBuilderState();
  const dispatch = useBuilderDispatch();

  function addField(type: FieldType) {
    if (state.fields.length >= MAX_FIELDS) return;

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

  return (
    <div className="
      overflow-hidden rounded-[30px]
      border border-white bg-white/50
      p-2 shadow-[0_25px_80px_rgba(69,19,36,0.15)]
    ">
      <div className="
        overflow-hidden rounded-[24px]
        border border-border bg-ivory
      ">
        {/* Toolbar */}

        <div className="
          flex flex-wrap items-center
          justify-between gap-3
          border-b border-border p-4 sm:px-6
        ">
          <div className="flex items-center gap-3">
            <div className="
              flex size-10 items-center justify-center
              rounded-xl bg-blush text-burgundy
            ">
              <Layers3 size={20} />
            </div>

            <div>
              <h3 className="
                font-display text-xl text-wine
              ">
                Velora Studio
              </h3>

              <p className="text-xs text-muted">
                Interactive playground
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              dispatch({ type: "RESET" })
            }
          >
            <RotateCcw size={14} />
            Reset
          </Button>
        </div>

        {/* Builder workspace */}

        <div className="
          grid min-w-0 grid-cols-1
          xl:grid-cols-[190px_minmax(0,1fr)_minmax(0,1.15fr)]
        ">
          {/* Field library */}

          <aside className="
            border-b border-border bg-white/40
            p-5 xl:border-b-0 xl:border-r
          ">
            <h4 className="
              mb-2 text-sm font-semibold text-wine
            ">
              Add elements
            </h4>

            <p className="
              mb-5 text-xs leading-relaxed text-muted
            ">
              Choose a field to add it to your form.
            </p>

            <div className="
              grid grid-cols-2 gap-2
              sm:grid-cols-3 xl:grid-cols-1
            ">
              {fieldOptions.map(({ type, icon: Icon }) => (
                <button
                  key={type}
                  type="button"
                  disabled={
                    state.fields.length >= MAX_FIELDS
                  }
                  onClick={() => addField(type)}
                  className="
                    group flex min-w-0 items-center gap-2
                    rounded-xl border border-border
                    bg-white p-3 text-left text-xs
                    font-medium text-wine
                    transition-colors hover:border-rose
                    hover:bg-blush/50
                    disabled:opacity-40
                  "
                >
                  <Icon
                    size={16}
                    className="shrink-0 text-burgundy"
                    aria-hidden="true"
                  />

                  <span className="flex-1">
                    {fieldLabels[type]}
                  </span>

                  <Plus
                    size={13}
                    className="shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div
              aria-live="polite"
              className="
                mt-5 rounded-xl bg-blush/60
                p-3 text-xs text-wine
              "
            >
              {state.fields.length} / {MAX_FIELDS} fields
            </div>
          </aside>

          {/* Editor panel */}

          <div className="
            min-w-0 border-b border-border
            p-5 xl:border-b-0 xl:border-r
          ">
            <h4 className="
              mb-4 text-sm font-semibold text-wine
            ">
              Form editor
            </h4>

            <label
              htmlFor="builder-title"
              className="mb-2 block text-xs text-muted"
            >
              Form title
            </label>

            <input
              id="builder-title"
              type="text"
              value={state.title}
              maxLength={80}
              onChange={(event) =>
                dispatch({
                  type: "UPDATE_TITLE",
                  title: event.target.value,
                })
              }
              className="
                mb-5 w-full rounded-xl
                border border-border bg-white
                px-4 py-3 text-sm text-wine
              "
            />

            {/* Drag and Drop */}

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

            {/* Empty state */}

            {state.fields.length === 0 && (
              <div className="
                rounded-2xl border border-dashed
                border-rose p-8 text-center
                text-sm text-muted
              ">
                Your canvas is empty.
                Add your first field.
              </div>
            )}

            {/* Theme controls */}

            <div className="
              mt-6 border-t border-border pt-5
            ">
              <div className="
                mb-4 flex items-center gap-2
                text-sm font-medium text-wine
              ">
                <Palette
                  size={17}
                  className="text-burgundy"
                  aria-hidden="true"
                />

                Appearance
              </div>

              <p className="
                mb-3 text-xs text-muted
              ">
                Brand color
              </p>

              <div className="flex flex-wrap gap-3">
                {themes.map((theme) => (
                  <button
                    key={theme.color}
                    type="button"
                    aria-label={`${theme.name} theme`}
                    aria-pressed={
                      state.color === theme.color
                    }
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_COLOR",
                        color: theme.color,
                      })
                    }
                    style={{
                      backgroundColor: theme.color,
                    }}
                    className="
                      flex size-10 items-center
                      justify-center rounded-full
                      border-2 border-white text-white
                      shadow-md
                    "
                  >
                    {state.color === theme.color && (
                      <Check size={16} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live preview */}

          <div className="
            min-w-0 bg-blush/40 p-5 sm:p-7
          ">
            <div className="
              mb-5 flex items-center
              justify-between gap-2
            ">
              <span className="
                flex items-center gap-2
                text-sm font-medium text-wine
              ">
                <Eye size={17} aria-hidden="true" />
                Live preview
              </span>

              <span className="
                flex items-center gap-1.5
                rounded-full bg-white/80
                px-3 py-1 text-xs text-success
              ">
                <span className="
                  size-1.5 rounded-full bg-success
                "/>

                Live
              </span>
            </div>

            <LiveFormPreview
              key={state.revision}
              state={state}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
