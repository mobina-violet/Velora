// نرخ تکمیل = پاسخ‌ها ÷ بازدیدها. اگه بازدیدی نباشه، عددی وجود نداره (null).
// یه نفر می‌تونه چند بار پاسخ بده، پس عدد رو روی ۱۰۰٪ سقف می‌ذاریم.
export function getCompletionRate(
  responses: number,
  views: number
): number | null {
  if (views <= 0) return null;

  return Math.min(100, Math.round((responses / views) * 100));
}