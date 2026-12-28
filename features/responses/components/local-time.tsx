"use client";

const formatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

// سرور ساعت UTC داره ولی کاربر ساعت خودش رو می‌خواد؛
// برای همین زمان توی مرورگر و با منطقه‌ی زمانی خود کاربر نشون داده می‌شه.
export function LocalTime({ value }: { value: string }) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return <span>—</span>;

  return (
    <time dateTime={value} suppressHydrationWarning>
      {formatter.format(date)}
    </time>
  );
}