import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z.email({
    error: "Please enter a valid email address.",
  }),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters.")
      .max(128, "Password is too long."),

    confirmPassword: z.string(),
  })
  //اینجا بررسی می‌کنیم که دو رمز عبور دقیقاً یکسان باشن.
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
