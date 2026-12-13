
import { z } from "zod";

export type AuthMode = "login" | "register";

export function createAuthSchema(mode: AuthMode) {
  return z
    .object({
      name: z.string().max(80),

      email: z.email({
        error: "Please enter a valid email address.",
      }),

      password: z
        .string()
        .min(
          mode === "register" ? 8 : 1,
          mode === "register"
            ? "Password must contain at least 8 characters."
            : "Please enter your password."
        )
        .max(128, "Password is too long."),

      confirmPassword: z.string(),
    })
    .superRefine((data, context) => {
      if (mode !== "register") return;

      if (data.name.trim().length < 2) {
        context.addIssue({
          code: "custom",
          path: ["name"],
          message: "Please enter your full name.",
        });
      }

      if (data.password !== data.confirmPassword) {
        context.addIssue({
          code: "custom",
          path: ["confirmPassword"],
          message: "Passwords do not match.",
        });
      }
    });
}

export const loginSchema =
  createAuthSchema("login");

export const registerSchema =
  createAuthSchema("register");

export type AuthValues =
  z.infer<typeof registerSchema>;
