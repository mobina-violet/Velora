"use client";

import { useEffect } from "react";

import { recordViewAction } from "../actions/record-view-action";

const VISITOR_KEY = "velora:visitor";

function getVisitorId(): string {
  let id = sessionStorage.getItem(VISITOR_KEY);

  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(VISITOR_KEY, id);
  }

  return id;
}

// یه بار به‌ازای هر تب و هر فرم، بازدید رو ثبت می‌کنه (ریفرش دوباره نمی‌شمره).
// هیچی روی صفحه نشون نمیده.
export function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const sentKey = `velora:viewed:${slug}`;

      if (sessionStorage.getItem(sentKey)) return;

      // قبل از ارسال علامت می‌زنیم تا در حالت dev (که effect دوبار اجرا می‌شه) تکراری نره.
      sessionStorage.setItem(sentKey, "1");

      void recordViewAction({ slug, visitorId: getVisitorId() });
    } catch {
      // sessionStorage ممکنه بلاک باشه (مثلاً حالت private)؛ مهم نیست.
    }
  }, [slug]);

  return null;
}