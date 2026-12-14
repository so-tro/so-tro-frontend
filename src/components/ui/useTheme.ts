"use client";

import { useSyncExternalStore } from "react";
import { readTheme, saveTheme, THEME_EVENT, type Theme } from "@/lib/theme";

// Theo dõi đổi giao diện ở tab này (THEME_EVENT) và ở tab khác (storage).
function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Giao diện người dùng chọn và hàm để đổi. Phía server luôn là "system", vào trình duyệt mới đọc giá trị đã lưu. */
export function useTheme(): [Theme, (theme: Theme) => void] {
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => "system");
  return [theme, saveTheme];
}
