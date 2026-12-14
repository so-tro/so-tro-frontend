"use client";

import { useLayoutEffect } from "react";
import { applyTheme, readTheme } from "@/lib/theme";

/**
 * Giữ giao diện đã chọn trên <html>: áp lại lúc mở trang (ở chế độ dev React dựng lại có thể xóa thuộc tính
 * mà script đầu trang vừa đặt) và áp theo khi đổi ở tab khác. Không hiện gì.
 */
export function ThemeSync() {
  useLayoutEffect(() => {
    const sync = () => applyTheme(readTheme());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return null;
}
