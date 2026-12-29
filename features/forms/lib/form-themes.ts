// رنگ فرم‌ها. توی دیتابیس فقط «اسم رنگ» ذخیره می‌شه (نه کد hex)،
// تا هیچ‌وقت چیز دلخواهی وارد CSS نشه.
// همین چهار رنگ توی بیلدر صفحه‌ی اصلی هم هستن.

export const FORM_THEMES = [
  { id: "burgundy", name: "Burgundy", color: "#80263C" },
  { id: "rose", name: "Rose", color: "#A83E5A" },
  { id: "forest", name: "Forest", color: "#316B5D" },
  { id: "cobalt", name: "Cobalt", color: "#3454B5" },
] as const;

export type FormThemeId = (typeof FORM_THEMES)[number]["id"];

export const FORM_THEME_IDS = FORM_THEMES.map((theme) => theme.id) as [
  FormThemeId,
  ...FormThemeId[],
];

export const DEFAULT_THEME_ID: FormThemeId = "burgundy";

export function isFormThemeId(value: unknown): value is FormThemeId {
  return FORM_THEMES.some((theme) => theme.id === value);
}

// هر مقدار ناشناخته (مثلاً ستون خالی یا قدیمی) به رنگ پیش‌فرض برمی‌گرده.
export function normalizeTheme(value: unknown): FormThemeId {
  return isFormThemeId(value) ? value : DEFAULT_THEME_ID;
}

export function getThemeColor(value: unknown): string {
  const id = normalizeTheme(value);

  return FORM_THEMES.find((theme) => theme.id === id)?.color ?? "#80263C";
}