// ---- Số và tiền ----

export const formatNumber = (value: number) => value.toLocaleString("vi-VN");

export const formatMoney = (value: number) => `${formatNumber(value)}đ`;

// ---- Ngày ----

/** "2026-03-01" thành "01/03/2026". */
export const formatDate = (value: string) => value.split("-").reverse().join("/");

/** Ngày hôm nay theo giờ máy, dạng yyyy-mm-dd cho ô nhập ngày. */
export function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

/** Thời điểm từ API (ISO) thành "14/12/2026" theo giờ máy. */
export const formatDay = (value: string) => new Date(value).toLocaleDateString("vi-VN");

/** Thời điểm từ API (ISO) thành giờ và ngày theo giờ máy. */
export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });
