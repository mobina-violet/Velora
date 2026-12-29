import { z } from "zod";

import { FORM_THEME_IDS } from "../lib/form-themes";

export const MAX_FORM_FIELDS = 30;

export const createFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Give your form a title (at least 2 characters).")
    .max(80, "Title must be 80 characters or fewer."),
});

export const formIdSchema = z.uuid({
  error: "Invalid form.",
});

export const fieldTypeSchema = z.enum([
  "text",
  "email",
  "number",
  "textarea",
  "checkbox",
]);

export const formFieldSchema = z.object({
  id: z.string().min(1).max(64),
  type: fieldTypeSchema,
  label: z
    .string()
    .trim()
    .min(1, "Every field needs a label.")
    .max(60, "Field labels must be 60 characters or fewer."),
  required: z.boolean(),
});

export const themeSchema = z.enum(FORM_THEME_IDS, {
  error: "Choose one of the available colors.",
});

export const updateFormSchema = z.object({
  id: formIdSchema,
  title: createFormSchema.shape.title,
  description: z
    .string()
    .trim()
    .max(300, "Description must be 300 characters or fewer."),
  theme: themeSchema,
  fields: z
    .array(formFieldSchema)
    .max(
      MAX_FORM_FIELDS,
      `A form can have at most ${MAX_FORM_FIELDS} fields.`
    )
    .refine(
      (fields) => new Set(fields.map((field) => field.id)).size === fields.length,
      "Fields must be unique."
    ),
});

export type CreateFormValues = z.infer<typeof createFormSchema>;
export type UpdateFormValues = z.infer<typeof updateFormSchema>;