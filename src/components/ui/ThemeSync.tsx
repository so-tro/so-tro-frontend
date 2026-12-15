"use client";

import { useLayoutEffect } from "react";
import { applyTheme, readTheme } from "@/lib/theme";

/**
 * Giữ giao diện đã chọn trên <html> và thẻ theme-color: áp lại lúc mở trang (ở chế độ dev React dựng lại có thể
 * xóa thuộc tính mà script đầu trang vừa đặt), áp theo khi đổi ở tab khác, và áp lại khi React ghi đè thẻ
 * theme-color trong <head>. Không hiện gì.
 */
export function ThemeSync() {
  useLayoutEffect(() => {
    const sync = () => applyTheme(readTheme());
    sync();
    window.addEventListener("storage", sync);
    const head = new MutationObserver(sync);
    head.observe(document.head, { subtree: true, childList: true, attributeFilter: ["content"] });
    return () => {
      window.removeEventListener("storage", sync);
      head.disconnect();
    };
  }, []);

  return null;
}
