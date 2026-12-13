
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  KeyRound,
  ArrowUpRight,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { PasswordInput } from "./password-input";

import { resetPasswordAction } from
  "../actions/password-actions";

import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "../schemas/password-schema";

export function ResetPasswordForm() {
  const router = useRouter();

  const [message, setMessage] =
    useState<string | null>(null);

  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),

    mode: "onBlur",

    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(
    values: ResetPasswordValues
  ) {
    setMessage(null);

    try {
      const result =
        await resetPasswordAction(values);

      setSuccess(result.success);
      setMessage(result.message);

      if (result.success && result.redirectTo) {
        router.replace(result.redirectTo);
      }
    } catch {
      setSuccess(false);
      setMessage(
        "Unable to update your password."
      );
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="
        mb-7 flex size-16 items-center
        justify-center rounded-2xl
        bg-blush text-burgundy
      ">
        <KeyRound size={28} aria-hidden="true" />
      </div>

      <span className="
        text-xs font-semibold uppercase
        tracking-[0.2em] text-burgundy
      ">
        Your next beginning
      </span>

      <h1 className="
        mt-4 font-display text-5xl
        leading-tight tracking-[-0.045em]
        text-wine sm:text-6xl
      ">
        A fresh{" "}
        <span className="italic text-burgundy">
          start.
        </span>
      </h1>

      <p className="
        mb-8 mt-4 text-sm
        leading-relaxed text-muted
      ">
        Choose a new password to securely
        access your Velora workspace.
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setMessage(null)}
        className="space-y-5"
      >
        {/* New password */}

        <div>
          <label
            htmlFor="new-password"
            className="
              mb-2 block text-sm
              font-medium text-wine
            "
          >
            New password
          </label>

          <PasswordInput
            id="new-password"
            autoComplete="new-password"
            placeholder="Create a new password"
            invalid={!!errors.password}
            aria-describedby={
              errors.password
                ? "new-password-error"
                : "password-hint"
            }
            {...register("password")}
          />

          {errors.password ? (
            <p
              id="new-password-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {errors.password.message}
            </p>
          ) : (
            <p
              id="password-hint"
              className="mt-2 text-xs text-muted"
            >
              Use at least 8 characters.
            </p>
          )}
        </div>

        {/* Confirm password */}

        <div>
          <label
            htmlFor="confirm-new-password"
            className="
              mb-2 block text-sm
              font-medium text-wine
            "
          >
            Confirm password
          </label>

          <PasswordInput
            id="confirm-new-password"
            autoComplete="new-password"
            placeholder="Repeat your new password"
            invalid={!!errors.confirmPassword}
            aria-describedby={
              errors.confirmPassword
                ? "confirm-new-password-error"
                : undefined
            }
            {...register("confirmPassword")}
          />

          {errors.confirmPassword && (
            <p
              id="confirm-new-password-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="
            w-full bg-linear-to-r
            from-burgundy to-wine text-white
          "
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={18}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
              Updating password...
            </>
          ) : (
            <>
              Update password
              <ArrowUpRight size={18} />
            </>
          )}
        </Button>

        {message && (
          <div
            role={success ? "status" : "alert"}
            className={`
              flex items-start gap-3
              rounded-xl border p-4 text-sm
              ${
                success
                  ? "border-success/20 bg-success/5 text-success"
                  : "border-error/20 bg-error/5 text-error"
              }
            `}
          >
            {success ? (
              <CheckCircle2
                size={18}
                className="shrink-0"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                size={18}
                className="shrink-0"
                aria-hidden="true"
              />
            )}

            <span>{message}</span>
          </div>
        )}
      </form>
    </div>
  );
}
