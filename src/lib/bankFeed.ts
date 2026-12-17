import type { Page } from "./admin";
import { api, API_URL } from "./api";
import {
  mockAssignTransaction,
  mockConnectBankFeed,
  mockDisconnectBankFeed,
  mockGetBankFeed,
  mockIgnoreTransaction,
  mockListBankTransactions,
  mockRematchTransaction,
} from "./bankFeedMock";

// TẠM THỜI: true thì dùng dữ liệu giả trong bankFeedMock.ts, false thì gọi API thật.
const USE_MOCK = true;

// ---- Kiểu dữ liệu ----

export type TransactionStatus = "Matched" | "Pending" | "Ignored";

export type TransactionReason = "NoCode" | "Ambiguous" | "NotPayable" | "Outgoing" | "Manual";

export type BankFeedStatus = {
  connected: boolean;
  integrationId: string | null;
  provider: "SePay" | null;
  lastReceivedAt: string | null;
  pendingCount: number;
};

/** Kết nối vừa tạo. Khóa chỉ có ở lần này. */
export type BankFeedConnection = { integrationId: string; provider: "SePay"; secret: string };

export type InvoiceBrief = {
  id: string;
  code: string;
  roomCode: string;
  tenantName: string;
  period: string;
  remaining: number;
};

export type BankTransaction = {
  id: string;
  amount: number;
  content: string;
  transferredAt: string;
  status: TransactionStatus;
  reason: TransactionReason | null;
  invoice: InvoiceBrief | null;
  suggestions: InvoiceBrief[];
};

// ---- Nhãn hiển thị ----

export const reasonLabels: Record<TransactionReason, string> = {
  NoCode: "Nội dung không có mã hóa đơn",
  Ambiguous: "Nội dung có nhiều mã hóa đơn",
  NotPayable: "Hóa đơn đã trả đủ, đã hủy hoặc chuyển kỳ sau",
  Outgoing: "Không phải tiền vào tài khoản",
  Manual: "Bạn đã gỡ hoặc bỏ qua",
};

/** Địa chỉ webhook để dán vào SePay. */
export const webhookUrl = (integrationId: string) => `${API_URL}/api/v1/webhooks/bank/sepay/${integrationId}`;

// ---- Gọi API ----

export const getBankFeed = () =>
  USE_MOCK ? mockGetBankFeed() : api<BankFeedStatus>("/bank-feed", { auth: true });

export const connectBankFeed = () =>
  USE_MOCK ? mockConnectBankFeed() : api<BankFeedConnection>("/bank-feed", { method: "POST", auth: true });

export const disconnectBankFeed = () =>
  USE_MOCK ? mockDisconnectBankFeed() : api("/bank-feed", { method: "DELETE", auth: true });

export function listBankTransactions(status: TransactionStatus, page: number) {
  return USE_MOCK
    ? mockListBankTransactions(status, page)
    : api<Page<BankTransaction>>(`/bank-transactions?status=${status}&page=${page}`, { auth: true });
}

export const assignTransaction = (id: string, invoiceId?: string, invoiceCode?: string) =>
  USE_MOCK
    ? mockAssignTransaction(id, invoiceId, invoiceCode)
    : api<BankTransaction>(`/bank-transactions/${id}/assign`, { body: { invoiceId, invoiceCode }, auth: true });

export const ignoreTransaction = (id: string) =>
  USE_MOCK
    ? mockIgnoreTransaction(id)
    : api<BankTransaction>(`/bank-transactions/${id}/ignore`, { method: "POST", auth: true });

export const rematchTransaction = (id: string) =>
  USE_MOCK
    ? mockRematchTransaction(id)
    : api<BankTransaction>(`/bank-transactions/${id}/rematch`, { method: "POST", auth: true });
