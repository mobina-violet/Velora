"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { useRouter } from "next/navigation";

import { LoaderCircle, Plus } from "lucide-react";

import { Input } from "@/components/ui/input";

import { createFormAction } from "../actions/forms-actions";
import { createFormSchema } from "../schemas/form-schema";

type CreateFormButtonProps = {
  // primary = دکمه‌ی پر‌رنگ، outline = دکمه‌ی کم‌رنگ کنار دکمه‌ی اصلی
  variant?: "primary" | "outline";
  // below = پنجره زیر دکمه باز می‌شه، above = بالای دکمه (برای جاهایی که overflow-hidden دارن)
  placement?: "below" | "above";
};

const buttonStyles = {
  primary:
    "bg-linear-to-r from-burgundy to-wine text-white shadow-md hover:opacity-90",
  outline:
    "border border-burgundy/25 bg-white/70 text-wine hover:bg-white",
} as const;

const panelStyles = {
  below: "right-0 top-[calc(100%+12px)]",
  above: "left-0 bottom-[calc(100%+12px)]",
} as const;

export function CreateFormButton({
  variant = "primary",
  placement = "below",
}: CreateFormButtonProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;

    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = createFormSchema.safeParse({ title });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a title.");
      return;
    }

    startTransition(async () => {
      const result = await createFormAction(parsed.data);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setTitle("");
      setOpen(false);

      // بعد از ساخت، مستقیم می‌ریم توی ادیتور همون فرم.
      if (result.formId) {
        router.push(`/dashboard/forms/${result.formId}`);
      }
    });
  }

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="create-form-panel"
        onClick={() => setOpen((previous) => !previous)}
        className={`
          flex items-center gap-2 rounded-full px-5 py-3
          text-sm font-medium transition
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-burgundy
          ${buttonStyles[variant]}
        `}
      >
        <Plus size={18} aria-hidden="true" />
        Create form
      </button>

      {open && (
        <form
          id="create-form-panel"
          noValidate
          onSubmit={handleSubmit}
          className={`
            absolute z-20 w-[min(22rem,calc(100vw-3rem))]
            rounded-2xl border border-[#ead6db]
            bg-white p-5 shadow-xl
            ${panelStyles[placement]}
          `}
        >
          <label
            htmlFor="new-form-title"
            className="mb-2 block text-sm font-medium text-wine"
          >
            Form title
          </label>

          <Input
            id="new-form-title"
            type="text"
            autoFocus
            maxLength={80}
            placeholder="e.g. Client intake"
            value={title}
            invalid={!!error}
            aria-describedby={error ? "new-form-error" : undefined}
            onChange={(event) => {
              setTitle(event.target.value);
              setError(null);
            }}
          />

          {error && (
            <p
              id="new-form-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="
              mt-4 flex w-full items-center justify-center gap-2
              rounded-full bg-burgundy px-5 py-3
              text-sm font-medium text-white transition
              hover:bg-wine disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {pending ? (
              <>
                <LoaderCircle
                  size={16}
                  className="motion-safe:animate-spin"
                  aria-hidden="true"
                />
                Creating...
              </>
            ) : (
              "Create"
            )}
          </button>
        </form>
      )}
    </div>
  );
}