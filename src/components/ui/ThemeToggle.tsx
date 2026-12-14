"use client";

import { saveTheme } from "@/lib/theme";
import { useIsDark } from "./useTheme";

// Nét vẽ chung của hai biểu tượng.
const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/**
 * Nút đổi nhanh giữa giao diện sáng và tối. Bấm là chọn cố định một trong hai; muốn quay lại
 * "Theo thiết bị" thì vào Cài đặt. Biểu tượng đổi bằng CSS (globals.css) nên mở trang không bị nháy sai biểu tượng.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const isDark = useIsDark();

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label="Giao diện tối"
      title={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
      onClick={() => saveTheme(isDark ? "light" : "dark")}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:text-ink ${className}`}
    >
      {/* Mặt trăng: đang sáng, bấm để sang tối */}
      <span className="theme-icon-moon">
        <svg {...iconProps}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      </span>

      {/* Mặt trời: đang tối, bấm để sang sáng */}
      <span className="theme-icon-sun">
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
    </button>
  );
}
