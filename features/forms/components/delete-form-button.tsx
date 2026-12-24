"use client";

import { useState, useTransition } from "react";

import { LoaderCircle, Trash2 } from "lucide-react";

import { deleteFormAction } from "../actions/forms-actions";

export function DeleteFormButton({
  formId,
  title,
}: {
  formId: string;
  title: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      const result = await deleteFormAction(formId);

      if (!result.success) {
        setError(result.message);
        setConfirming(false);
      }
    });
  }

  if (!confirming) {
    return (
      <div>
        <button
          type="button"
          aria-label={`Delete ${title}`}
          onClick={() => setConfirming(true)}
          className="
            inline-flex items-center gap-1.5 rounded-full
            px-3 py-2 text-xs font-medium text-muted
            transition-colors hover:bg-error/5 hover:text-error
            focus-visible:outline-2 focus-visible:outline-error
          "
        >
          <Trash2 size={15} aria-hidden="true" />
          Delete
        </button>

        {error && (
          <p role="alert" className="mt-1 text-xs text-error">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted">Delete this form?</span>

      <button
        type="button"
        disabled={pending}
        onClick={handleDelete}
        className="
          inline-flex items-center gap-1.5 rounded-full
          bg-error px-3 py-2 text-xs font-medium text-white
          transition hover:opacity-90 disabled:opacity-60
        "
      >
        {pending && (
          <LoaderCircle
            size={14}
            className="motion-safe:animate-spin"
            aria-hidden="true"
          />
        )}
        Yes, delete
      </button>

      <button
        type="button"
        disabled={pending}
        onClick={() => setConfirming(false)}
        className="
          rounded-full px-3 py-2 text-xs font-medium text-wine
          transition-colors hover:bg-blush/60 disabled:opacity-60
        "
      >
        Cancel
      </button>
    </div>
  );
}