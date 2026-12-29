"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

import {
  createFormSchema,
  formIdSchema,
  updateFormSchema,
} from "../schemas/form-schema";

import type { FormActionResult } from "../types";

const SESSION_EXPIRED = "Your session has expired. Please sign in again.";

async function getAuthenticatedUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return { supabase, user: error ? null : user };
}

function slugify(title: string) {
  const base = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");

  return base || "form";
}

function createSlug(title: string) {
  return `${slugify(title)}-${crypto.randomUUID().slice(0, 8)}`;
}

// CREATE

export async function createFormAction(
  values: unknown
): Promise<FormActionResult> {
  const parsed = createFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ?? "Please check the form title.",
    };
  }

  try {
    const { supabase, user } = await getAuthenticatedUser();

    if (!user) {
      return { success: false, message: SESSION_EXPIRED };
    }

    // اگه slug تکراری شد (کد 23505)، با یه پسوند جدید دوباره تلاش می‌کنیم.
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data, error } = await supabase
        .from("forms")
        .insert({
          user_id: user.id,
          title: parsed.data.title,
          description: "",
          slug: createSlug(parsed.data.title),
          fields: [],
          status: "draft",
        })
        .select("id")
        .single();

      if (!error) {
        revalidatePath("/dashboard/forms");
        revalidatePath("/dashboard");

        return {
          success: true,
          message: "Form created.",
          formId: data.id,
        };
      }

      if (error.code === "23505") continue;

      console.error("Create form error:", {
        code: error.code,
        message: error.message,
      });

      break;
    }

    return {
      success: false,
      message: "Unable to create the form. Please try again.",
    };
  } catch (error) {
    console.error(
      "Create form exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

// UPDATE

export async function updateFormAction(
  values: unknown
): Promise<FormActionResult> {
  const parsed = updateFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ?? "Please check your form.",
    };
  }

  const { id, title, description, theme, fields } = parsed.data;

  try {
    const { supabase, user } = await getAuthenticatedUser();

    if (!user) {
      return { success: false, message: SESSION_EXPIRED };
    }

    const { data, error } = await supabase
      .from("forms")
      .update({
        title,
        description,
        theme,
        fields,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select("id");

    if (error) {
      console.error("Update form error:", {
        code: error.code,
        message: error.message,
      });

      return {
        success: false,
        message: "Unable to save your changes. Please try again.",
      };
    }

    if (!data || data.length === 0) {
      return { success: false, message: "Form not found." };
    }

    revalidatePath("/dashboard/forms");
    revalidatePath(`/dashboard/forms/${id}`);

    return { success: true, message: "All changes saved.", formId: id };
  } catch (error) {
    console.error(
      "Update form exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

// DELETE

export async function deleteFormAction(
  formId: unknown
): Promise<FormActionResult> {
  const parsed = formIdSchema.safeParse(formId);

  if (!parsed.success) {
    return { success: false, message: "Invalid form." };
  }

  try {
    const { supabase, user } = await getAuthenticatedUser();

    if (!user) {
      return { success: false, message: SESSION_EXPIRED };
    }

    const { data, error } = await supabase
      .from("forms")
      .delete()
      .eq("id", parsed.data)
      .eq("user_id", user.id)
      .select("id");

    if (error) {
      console.error("Delete form error:", {
        code: error.code,
        message: error.message,
      });

      return {
        success: false,
        message: "Unable to delete the form. Please try again.",
      };
    }

    if (!data || data.length === 0) {
      return { success: false, message: "Form not found." };
    }

    revalidatePath("/dashboard/forms");
    revalidatePath("/dashboard");

    return { success: true, message: "Form deleted." };
  } catch (error) {
    console.error(
      "Delete form exception:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}