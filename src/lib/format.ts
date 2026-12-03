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
