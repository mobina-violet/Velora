
"use client";

import { useSortable } from "@dnd-kit/react/sortable";
import { GripVertical, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  fieldLabels,
  type FormField,
  type BuilderAction,
} from "./builder-model";

type SortableFieldProps = {
  field: FormField;
  index: number;
  dispatch: React.Dispatch<BuilderAction>;
};

export function SortableField({
  field,
  index,
  dispatch,
}: SortableFieldProps) {
  const { ref, handleRef, isDragging } = useSortable({
    id: field.id,
    index,
  });

  return (
    <div
      ref={ref}
      className={cn(
        `rounded-2xl border border-border
         bg-white p-3 shadow-sm`,
        isDragging && "border-burgundy opacity-70"
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <button
          ref={handleRef}
          type="button"
          aria-label={`Reorder ${field.label || fieldLabels[field.type]}`}
          className="
            flex size-9 shrink-0 touch-none
            cursor-grab items-center justify-center
            rounded-lg text-burgundy
            hover:bg-blush active:cursor-grabbing
          "
        >
          <GripVertical size={18} />
        </button>

        <span className="
          min-w-0 flex-1 text-xs font-medium text-muted
        ">
          {fieldLabels[field.type]}
        </span>

        <button
          type="button"
          aria-label={`Remove ${field.label || fieldLabels[field.type]}`}
          onClick={() =>
            dispatch({
              type: "REMOVE_FIELD",
              id: field.id,
            })
          }
          className="
            flex size-9 items-center justify-center
            rounded-lg text-burgundy hover:bg-blush
          "
        >
          <Trash2 size={16} />
        </button>
      </div>

      <input
        type="text"
        aria-label={`Label for field ${index + 1}`}
        value={field.label}
        maxLength={60}
        onChange={(event) =>
          dispatch({
            type: "UPDATE_LABEL",
            id: field.id,
            label: event.target.value,
          })
        }
        className="
          w-full rounded-xl border border-border
          bg-ivory px-3 py-2.5 text-sm text-wine
        "
      />

      <label className="
        mt-3 flex cursor-pointer
        items-center gap-2 text-xs text-muted
      ">
        <input
          type="checkbox"
          checked={field.required}
          onChange={() =>
            dispatch({
              type: "TOGGLE_REQUIRED",
              id: field.id,
            })
          }
          className="accent-burgundy"
        />

        Required field
      </label>
    </div>
  );
}
