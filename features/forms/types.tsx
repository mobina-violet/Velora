import type {
  FieldType,
  FormField,
} from "@/features/landing/components/builder/builder-model";

export type { FieldType, FormField };

export type FormStatus = "draft" | "published";

// یک ردیف از جدول forms، همون چیزی که توی داشبورد نشون می‌دیم.
export type FormSummary = {
  id: string;
  title: string;
  description: string | null;
  slug: string;
  status: FormStatus;
  fields: FormField[];
  created_at: string;
  updated_at: string;
};

export type FormActionResult = {
  success: boolean;
  message: string;
  formId?: string;
};