"use client";

import { useLayoutEffect } from "react";
import { watchInstallPrompt } from "@/lib/install";

/** Đặt ở layout gốc để không lỡ lời mời cài của trình duyệt. Không hiện gì. */
export function InstallPromptCapture() {
  useLayoutEffect(() => watchInstallPrompt(), []);
  return null;
}
