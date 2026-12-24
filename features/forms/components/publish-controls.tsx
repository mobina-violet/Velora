"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  Check,
  CircleAlert,
  Copy,
  ExternalLink,
  Globe,
  LoaderCircle,
} from "lucide-react";

import { setFormStatusAction } from "../actions/publish-actions";

import type { FormStatus } from "../types";

type PublishControlsProps = {
  formId: string;
  slug: string;
  status: FormStatus;
  // تعداد فیلدهای ذخیره‌شده؛ Publish همیشه آخرین نسخه‌ی ذخیره‌شده رو منتشر می‌کنه.
  savedFieldCount: number;
};

export function PublishControls({
  formId,
  slug,
  status,
  savedFieldCount,
}: PublishControlsProps) {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  const published = status === "published";
  const publicPath = `/f/${slug}`;

  function changeStatus(next: FormStatus) {
    setError(null);

    startTransition(async () => {
      const result = await setFormStatusAction({ id: formId, status: next });

      if (!result.success) {
        setError(result.message);
        return;
      }

      router.refresh();
    });
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${publicPath}`
      );

      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn't copy the link. Copy it from the address bar instead.");
    }
  }

  return (
    <section
      aria-label="Publishing"
      className="rounded-[22px] border border-[#ead6db] bg-white/75 p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-xl ${
              published ? "bg-success/10 text-success" : "bg-blush text-burgundy"
            }`}
          >
            <Globe size={20} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-wine">
              {published ? "Your form is live" : "This form is a draft"}
            </h2>

            <p className="mt-0.5 text-xs text-muted">
              {published
                ? "Anyone with the link can fill it out. Publishing shares your last saved version."
                : savedFieldCount === 0
                  ? "Add at least one field and save, then you can publish it."
                  : "Publish it to get a public link. Only your last saved version is shared."}
            </p>
          </div>
        </div>

        {published ? (
          <button
            type="button"
            onClick={() => changeStatus("draft")}
            disabled={pending}
            className="flex items-center gap-2 rounded-full border border-burgundy/25 px-5 py-2.5 text-sm font-medium text-wine transition-colors hover:bg-blush/50 disabled:opacity-60"
          >
            {pending && (
              <LoaderCircle
                size={15}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}
            Unpublish
          </button>
        ) : (
          <button
            type="button"
            onClick={() => changeStatus("published")}
            disabled={pending || savedFieldCount === 0}
            className="flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-wine disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending && (
              <LoaderCircle
                size={15}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}
            Publish
          </button>
        )}
      </div>

      {published && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#ead6db] bg-ivory px-4 py-3">
          <code
            dir="ltr"
            className="min-w-0 flex-1 truncate text-sm text-wine"
          >
            {publicPath}
          </code>

          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-burgundy transition-colors hover:bg-blush/60"
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy link"}
          </button>

          <a
            href={publicPath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-burgundy transition-colors hover:bg-blush/60"
          >
            <ExternalLink size={14} aria-hidden="true" />
            Open
          </a>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 text-xs text-error"
        >
          <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </section>
  );
}