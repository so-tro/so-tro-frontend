import { api } from "./api";

// ---- Kiểu dữ liệu ----

export type InvoiceStatus = "Draft" | "Issued" | "Void";

export type InvoiceSummary = {
  id: string;
  roomCode: string;
  tenantName: string;
  status: InvoiceStatus;
  total: number;
  code: string | null;
  dueDate: string | null;
  overdue: boolean;
  /** Nháp lệch với số liệu hiện tại. */
  outdated: boolean;
};

export type InvoiceList = {
  period: string;
  /** Phòng đủ số nhưng chưa có hóa đơn. */
  pendingRooms: number;
  /** Phòng chưa tính được tiền. */
  missingRooms: number;
  billingNotice: string | null;
  /** Hạn thanh toán nếu phát hành bây giờ. */
  dueDate: string | null;
  hasBankAccount: boolean;
  invoices: InvoiceSummary[];
};

export type InvoiceLine = {
  id: string;
  kind: "Rent" | "Electricity" | "Water" | "Service" | "Adjustment";
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number | null;
  amount: number;
  note: string | null;
};

export type PaymentInfo = {
  bankName: string;
  accountNumber: string;
  accountName: string;
  content: string;
  /** Link ảnh QR của vietqr.io. */
  qrImageUrl: string;
};

export type Invoice = {
  id: string;
  period: string;
  status: InvoiceStatus;
  roomCode: string;
  tenantName: string;
  propertyName: string | null;
  total: number;
  code: string | null;
  publicToken: string | null;
  dueDate: string | null;
  overdue: boolean;
  outdated: boolean;
  voidReason: string | null;
  payment: PaymentInfo | null;
  lines: InvoiceLine[];
};

export type PublicInvoice = {
  period: string;
  status: InvoiceStatus;
  propertyName: string;
  roomCode: string;
  tenantName: string;
  code: string;
  dueDate: string;
  total: number;
  payment: PaymentInfo | null;
  lines: InvoiceLine[];
};

// ---- Theo nhà và kỳ (`month` dạng yyyy-mm) ----

export const listInvoices = (propertyId: string, month: string) =>
  api<InvoiceList>(`/properties/${propertyId}/invoices?period=${month}-01`, { auth: true });

export const generateInvoices = (propertyId: string, month: string) =>
  api<InvoiceList>(`/properties/${propertyId}/invoices/generate`, { body: { period: `${month}-01` }, auth: true });

export const issueAllInvoices = (propertyId: string, month: string) =>
  api<InvoiceList>(`/properties/${propertyId}/invoices/issue`, { body: { period: `${month}-01` }, auth: true });

// ---- Một hóa đơn ----

export const getInvoice = (id: string) => api<Invoice>(`/invoices/${id}`, { auth: true });

export const issueInvoice = (id: string) => api<Invoice>(`/invoices/${id}/issue`, { method: "POST", auth: true });

export const voidInvoice = (id: string, reason: string) =>
  api<Invoice>(`/invoices/${id}/void`, { body: { reason }, auth: true });

export const addAdjustment = (id: string, name: string, amount: number) =>
  api<Invoice>(`/invoices/${id}/adjustments`, { body: { name, amount }, auth: true });

export const removeAdjustment = (id: string, lineId: string) =>
  api<Invoice>(`/invoices/${id}/adjustments/${lineId}`, { method: "DELETE", auth: true });

export const deleteInvoice = (id: string) => api(`/invoices/${id}`, { method: "DELETE", auth: true });

// ---- Người thuê xem ----

export const getPublicInvoice = (token: string) => api<PublicInvoice>(`/public/invoices/${token}`);
