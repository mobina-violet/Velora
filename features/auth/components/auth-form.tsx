"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ArrowUpRight, Info, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { PasswordInput } from "./password-input";

import { loginAction, registerAction } from "../actions/auth-actions";

import {
  createAuthSchema,
  type AuthMode,
  type AuthValues,
} from "../schemas/auth-schema";

const content = {
  login: {
    eyebrow: "Welcome back",
    title: "Sign in to",
    accent: "Velora.",
    description: "Pick up right where you left off in your creative workspace.",
    submit: "Sign in",
    switchText: "New to Velora?",
    switchLabel: "Create an account",
    switchHref: "/register",
  },
  register: {
    eyebrow: "Get started",
    title: "Create your",
    accent: "account.",
    description: "Start building beautiful forms in just a few minutes.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/login",
  },
} as const;

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const copy = content[mode];
  const isRegister = mode === "register";

  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const schema = useMemo(() => createAuthSchema(mode), [mode]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: AuthValues) {
    setMessage(null);

    try {
      const result = isRegister
        ? await registerAction(values)
        : await loginAction(values);

      setSuccess(result.success);
      setMessage(result.message);

      if (result.success && result.redirectTo) {
        router.replace(result.redirectTo);
        router.refresh();
        return;
      }

      if (result.success && isRegister) {
        reset();
      }
    } catch {
      setSuccess(false);
      setMessage("Unable to connect. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-md">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
        {copy.eyebrow}
      </span>

      <h1 className="mt-4 font-display text-5xl leading-tight tracking-[-0.045em] text-wine sm:text-6xl">
        {copy.title}{" "}
        <span className="italic text-burgundy">{copy.accent}</span>
      </h1>

      <p className="mb-8 mt-4 text-sm leading-relaxed text-muted">
        {copy.description}
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setMessage(null)}
        className="space-y-5"
      >
        {isRegister && (
          <div>
            <label
              htmlFor="auth-name"
              className="mb-2 block text-sm font-medium text-wine"
            >
              Full name
            </label>

            <Input
              id="auth-name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              invalid={!!errors.name}
              aria-describedby={errors.name ? "auth-name-error" : undefined}
              {...register("name")}
            />

            {errors.name && (
              <p
                id="auth-name-error"
                role="alert"
                className="mt-2 text-xs text-error"
              >
                {errors.name.message}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="mb-2 block text-sm font-medium text-wine"
          >
            Email address
          </label>

          <Input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={!!errors.email}
            aria-describedby={errors.email ? "auth-email-error" : undefined}
            {...register("email")}
          />

          {errors.email && (
            <p
              id="auth-email-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="auth-password"
              className="block text-sm font-medium text-wine"
            >
              Password
            </label>

            {!isRegister && (
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-burgundy hover:underline"
              >
                Forgot password?
              </Link>
            )}
          </div>

          <PasswordInput
            id="auth-password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder={isRegister ? "At least 8 characters" : "Your password"}
            invalid={!!errors.password}
            aria-describedby={
              errors.password ? "auth-password-error" : undefined
            }
            {...register("password")}
          />

          {errors.password && (
            <p
              id="auth-password-error"
              role="alert"
              className="mt-2 text-xs text-error"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        {isRegister && (
          <div>
            <label
              htmlFor="auth-confirm-password"
              className="mb-2 block text-sm font-medium text-wine"
            >
              Confirm password
            </label>

            <PasswordInput
              id="auth-confirm-password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              invalid={!!errors.confirmPassword}
              aria-describedby={
                errors.confirmPassword
                  ? "auth-confirm-password-error"
                  : undefined
              }
              {...register("confirmPassword")}
            />

            {errors.confirmPassword && (
              <p
                id="auth-confirm-password-error"
                role="alert"
                className="mt-2 text-xs text-error"
              >
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full bg-linear-to-r from-burgundy to-wine text-white"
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
              {copy.submit}
              <ArrowUpRight size={18} />
            </>
          )}
        </Button>

        {message && (
          <div
            role={success ? "status" : "alert"}
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              success
                ? "border-rose/30 bg-blush/50 text-wine"
                : "border-error/20 bg-error/5 text-error"
            }`}
          >
            <Info size={18} className="shrink-0" aria-hidden="true" />
            <span>{message}</span>
          </div>
        )}
      </form>

      <p className="mt-8 text-sm text-muted">
        {copy.switchText}{" "}
        <Link
          href={copy.switchHref}
          className="font-medium text-burgundy hover:underline"
        >
          {copy.switchLabel}
        </Link>
      </p>
    </div>
  );
}