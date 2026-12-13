
"use client";

import { useState } from "react";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Mail,
  ArrowLeft,
  ArrowUpRight,
  LoaderCircle,
  Info,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { forgotPasswordAction } from
  "../actions/password-actions";

import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "../schemas/password-schema";

export function ForgotPasswordForm() {
  const [message, setMessage] =
    useState<string | null>(null);

  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(
    values: ForgotPasswordValues
  ) {
    setMessage(null);

    try {
      const result =
        await forgotPasswordAction(values);

      setSuccess(result.success);
      setMessage(result.message);
    } catch {
      setSuccess(false);
      setMessage(
        "Unable to connect. Please try again."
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
        <Mail size={28} aria-hidden="true" />
      </div>

      <span className="
        text-xs font-semibold uppercase
        tracking-[0.2em] text-burgundy
      ">
        A little help
      </span>

      <h1 className="
        mt-4 font-display text-5xl
        leading-tight tracking-[-0.045em]
        text-wine sm:text-6xl
      ">
        Forgot{" "}
        <span className="italic text-burgundy">
          password?
        </span>
      </h1>

      <p className="
        mb-8 mt-4 text-sm
        leading-relaxed text-muted
      ">
        Enter your email address and we&apos;ll
        help you get back to your creative space.
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setMessage(null)}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="recovery-email"
            className="
              mb-2 block text-sm
              font-medium text-wine
            "
          >
            Email address
          </label>

          <Input
            id="recovery-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={!!errors.email}
            aria-describedby={
              errors.email
                ? "recovery-email-error"
                : undefined
            }
            {...register("email")}
          />

          {errors.email && (
            <p
              id="recovery-email-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {errors.email.message}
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
              Please wait...
            </>
          ) : (
            <>
              Send reset link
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
                  ? "border-rose/30 bg-blush/50 text-wine"
                  : "border-error/20 bg-error/5 text-error"
              }
            `}
          >
            <Info
              size={18}
              className="shrink-0"
              aria-hidden="true"
            />
            <span>{message}</span>
          </div>
        )}
      </form>

      <Link
        href="/login"
        className="
          mt-8 inline-flex items-center
          gap-2 text-sm font-medium
          text-burgundy hover:underline
        "
      >
        <ArrowLeft size={16} />
        Back to sign in
      </Link>
    </div>
  );
}
