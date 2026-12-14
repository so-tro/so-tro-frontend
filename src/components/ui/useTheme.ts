"use client";

import { useSyncExternalStore } from "react";
import { readTheme, saveTheme, THEME_EVENT, type Theme } from "@/lib/theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

// Theo dõi đổi giao diện ở tab này (THEME_EVENT) và ở tab khác (storage).
function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Như subscribe, thêm theo dõi thiết bị đổi giữa sáng và tối (khi đang để "Theo thiết bị").
function subscribeDark(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", onChange);
  const unsubscribe = subscribe(onChange);
  return () => {
    media.removeEventListener("change", onChange);
    unsubscribe();
  };
}

/** Giao diện người dùng chọn và hàm để đổi. Phía server luôn là "system", vào trình duyệt mới đọc giá trị đã lưu. */
export function useTheme(): [Theme, (theme: Theme) => void] {
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => "system");
  return [theme, saveTheme];
}

/** Đang hiện giao diện tối hay không, tính cả trường hợp "Theo thiết bị". Phía server luôn là false. */
export function useIsDark(): boolean {
  return useSyncExternalStore(
    subscribeDark,
    () => {
      const theme = readTheme();
      return theme === "dark" || (theme === "system" && window.matchMedia(DARK_QUERY).matches);
    },
    () => false,
  );
}
