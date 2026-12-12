import { api } from "./api";

// ---- Kiểu dữ liệu ----

export type MonthReport = {
  period: string;
  invoices: number;
  paidInvoices: number;
  /** Tiền phát sinh trong kỳ, không gồm nợ cũ chuyển sang. */
  billed: number;
  collected: number;
  outstanding: number;
  /** kWh */
  electricity: number;
  /** m³ */
  water: number;
};

export type Report = {
  period: string;
  /** 6 kỳ, kỳ đang chọn đứng cuối. */
  months: MonthReport[];
  /** Tiền nhận trong tháng theo ngày thu. */
  received: { cash: number; bankTransfer: number; deposit: number };
};

// ---- Gọi API ----

/** `month` dạng yyyy-mm. */
export const getReport = (propertyId: string, month: string) =>
  api<Report>(`/properties/${propertyId}/reports?period=${month}-01`, { auth: true });

/** Phần trăm đã thu, 0 khi chưa có gì phải thu. */
export const collectedPercent = ({ billed, collected }: MonthReport) =>
  billed > 0 ? Math.floor((collected * 100) / billed) : 0;
