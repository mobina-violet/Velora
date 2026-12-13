"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { PasswordInput } from "./password-input";

import { loginAction, registerAction } from "../actions/auth-actions";

import {
  loginSchema,
  registerSchema,
  type AuthMode,
  type AuthValues,
} from "../schemas/auth-schema";

type AuthFormProps = {
  mode: AuthMode;
};

function FieldError({ message, id }: { message?: string; id: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-error">
      {message}
    </p>
  );
}

const labelClassName = "mb-2 block text-sm font-medium text-wine";

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();

  const isRegister = mode === "register";

  const [message, setMessage] = useState<string | null>(null);

  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthValues>({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),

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

      setMessageType(result.success ? "success" : "error");

      setMessage(result.message);

      if (result.success && result.redirectTo) {
        router.replace(result.redirectTo);
      }
    } catch {
      setMessageType("error");

      setMessage("Unable to connect. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Heading */}

      <div className="mb-8">
        <span
          className="
          text-xs font-semibold uppercase
          tracking-[0.2em] text-burgundy
        ">
          {isRegister
            ? "Your beautiful beginning"
            : "Welcome to your workspace"}
        </span>

        <h1
          className="
          mt-4 font-display text-5xl
          leading-tight tracking-[-0.045em]
          text-wine sm:text-6xl
        ">
          {isRegister ? (
            <>
              Let&apos;s <span className="italic text-burgundy">create.</span>
            </>
          ) : (
            <>
              Welcome <span className="italic text-burgundy">back.</span>
            </>
          )}
        </h1>

        <p
          className="
          mt-4 text-sm leading-relaxed text-muted
        ">
          {isRegister
            ? "Create your account and make room for your next beautiful idea."
            : "Your next beautiful idea is waiting for you."}
        </p>
      </div>

      {/* Form */}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setMessage(null)}
        className="space-y-5">
        {/* Name */}

        {isRegister && (
          <div>
            <label htmlFor="auth-name" className={labelClassName}>
              Full name
            </label>

            <Input
              id="auth-name"
              autoComplete="name"
              placeholder="Your full name"
              invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />

            <FieldError id="name-error" message={errors.name?.message} />
          </div>
        )}

        {/* Email */}

        <div>
          <label htmlFor="auth-email" className={labelClassName}>
            Email address
          </label>

          <Input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />

          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        {/* Password */}

        <div>
          <div
            className="
  flex items-center justify-between gap-3
">
            <label htmlFor="auth-password" className={labelClassName}>
              Password
            </label>

            {!isRegister && (
              <Link
                href="/forgot-password"
                className="
        mb-2 text-xs font-medium
        text-burgundy hover:underline
      ">
                Forgot password?
              </Link>
            )}
          </div>

          <PasswordInput
            id="auth-password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder={
              isRegister ? "Create a password" : "Enter your password"
            }
            invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />

          <FieldError id="password-error" message={errors.password?.message} />

          {isRegister && !errors.password && (
            <p className="mt-2 text-xs text-muted">
              Use at least 8 characters.
            </p>
          )}
        </div>

        {/* Confirm password */}

        {isRegister && (
          <div>
            <label htmlFor="confirm-password" className={labelClassName}>
              Confirm password
            </label>

            <PasswordInput
              id="confirm-password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              invalid={!!errors.confirmPassword}
              aria-describedby={
                errors.confirmPassword ? "confirm-error" : undefined
              }
              {...register("confirmPassword")}
            />

            <FieldError
              id="confirm-error"
              message={errors.confirmPassword?.message}
            />
          </div>
        )}

        {/* Submit */}

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="
            mt-2 w-full bg-linear-to-r
            from-burgundy to-wine
            text-white shadow-lg
            shadow-burgundy/15
          ">
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={18}
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />
              Please wait...
            </>
          ) : (
            <>
              {isRegister ? "Create account" : "Sign in"}

              <ArrowUpRight size={18} aria-hidden="true" />
            </>
          )}
        </Button>

        {/* Server response */}

        {message && (
          <div
            role={messageType === "error" ? "alert" : "status"}
            className={`
              flex items-start gap-3
              rounded-xl border p-4 text-sm
              ${
                messageType === "error"
                  ? "border-error/20 bg-error/5 text-error"
                  : "border-success/20 bg-success/5 text-success"
              }
            `}>
            {messageType === "error" ? (
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
            )}

            <span>{message}</span>
          </div>
        )}
      </form>

      {/* Switch authentication mode */}

      <p
        className="
        mt-7 text-center text-sm text-muted
      ">
        {isRegister ? "Already have an account?" : "New to Velora?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="
            font-semibold text-burgundy
            hover:underline
          ">
          {isRegister ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
