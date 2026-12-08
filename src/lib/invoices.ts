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
  paidAmount: number;
  /** Còn phải trả, âm là khách trả dư. */
  remaining: number;
  /** Số còn lại đã chuyển sang hóa đơn kỳ sau. */
  carried: boolean;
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
  kind: "Rent" | "Electricity" | "Water" | "Service" | "Adjustment" | "CarryOver";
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

export type PaymentMethod = "Cash" | "BankTransfer" | "Deposit";

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  Cash: "Tiền mặt",
  BankTransfer: "Chuyển khoản",
  Deposit: "Trừ cọc",
};

export type PaymentRecord = {
  id: string;
  amount: number;
  method: PaymentMethod;
  paidOn: string;
  note: string | null;
  /** Đã hủy, không tính vào số đã thu. */
  voided: boolean;
  voidReason: string | null;
};

export type PaymentInput = Pick<PaymentRecord, "amount" | "method" | "paidOn" | "note">;

export type Debt = {
  /** Hóa đơn nên thu trước. */
  invoiceId: string;
  roomCode: string;
  tenantName: string;
  amount: number;
  period: string;
  /** Hạn của khoản nợ lâu nhất. */
  sinceDueDate: string;
  daysOverdue: number;
};

export type DebtList = { total: number; debts: Debt[] };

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
  paidAmount: number;
  remaining: number;
  carriedToInvoiceId: string | null;
  carriedToPeriod: string | null;
  payments: PaymentRecord[];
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
  paidAmount: number;
  remaining: number;
  carriedToPeriod: string | null;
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

// ---- Thu tiền và công nợ ----

export const addPayment = (id: string, input: PaymentInput) =>
  api<Invoice>(`/invoices/${id}/payments`, { body: input, auth: true });

export const voidPayment = (id: string, paymentId: string, reason: string) =>
  api<Invoice>(`/invoices/${id}/payments/${paymentId}/void`, { body: { reason }, auth: true });

export const listDebts = (propertyId: string) => api<DebtList>(`/properties/${propertyId}/debts`, { auth: true });

// ---- Người thuê xem ----

export const getPublicInvoice = (token: string) => api<PublicInvoice>(`/public/invoices/${token}`);
