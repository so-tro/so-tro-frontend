// ---- Kiểu và khóa lưu ----

/** Giao diện người dùng chọn. "system": theo chế độ sáng hoặc tối của thiết bị. */
export type Theme = "system" | "light" | "dark";

/** Trình duyệt nhớ lựa chọn giao diện giữa các lần mở. */
export const THEME_KEY = "so-tro.theme";

/** Phát khi đổi giao diện ở tab này, để các nơi đang hiện lựa chọn cập nhật theo. */
export const THEME_EVENT = "so-tro:theme";

/** Màu nền trang (--page trong globals.css), dùng cho thanh trạng thái điện thoại và manifest. */
export const PAGE_COLORS = { light: "#f4f7fc", dark: "#0a101c" };

// ---- Chạy trước khi vẽ trang ----

/**
 * Đoạn script đặt trong <head> của layout gốc: áp giao diện đã lưu lên <html> ngay lúc đọc HTML,
 * trước khi trình duyệt vẽ, để không nháy sáng rồi mới chuyển tối. Không có lựa chọn thì để CSS theo thiết bị.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;

// ---- Đọc, áp, lưu ----

/** Giao diện đã lưu; chưa chọn hoặc không đọc được thì theo thiết bị. */
export function readTheme(): Theme {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

/** Đặt giao diện lên <html>. "system" thì bỏ thuộc tính để CSS theo thiết bị. */
export function applyTheme(theme: Theme) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  applyThemeColor(theme);
}

// Thẻ theme-color chỉ tự theo thiết bị, nên khi chọn cố định phải đổi cả hai thẻ sang cùng một màu.
function applyThemeColor(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const scheme = theme !== "system" ? theme : meta.media.includes("dark") ? "dark" : "light";
    // Chỉ ghi khi khác, vì ThemeSync theo dõi chính thẻ này.
    if (meta.content !== PAGE_COLORS[scheme]) meta.content = PAGE_COLORS[scheme];
  });
}

/** Lưu lựa chọn, áp ngay và báo cho các nơi đang hiện lựa chọn. */
export function saveTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Trình duyệt chặn lưu thì vẫn áp cho lần mở này.
  }
  applyTheme(theme);
  window.dispatchEvent(new Event(THEME_EVENT));
}
