import { api } from "./api";

// ---- Kiểu dữ liệu ----

export type OwnerStatus = "PendingVerification" | "Active" | "Locked";

export type AdminOwner = {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  status: OwnerStatus;
  properties: number;
  rooms: number;
  createdAt: string;
  lastLoginAt: string | null;
};

export type Page<T> = { items: T[]; total: number; page: number; pageSize: number };

/** Hóa đơn đã phát hành của một kỳ và tiền thu trong tháng đó. */
export type BillingStats = { invoices: number; paidInvoices: number; collected: number };

export type AdminProperty = { id: string; name: string; address: string; rooms: number; occupiedRooms: number };

export type AdminOwnerDetail = {
  owner: AdminOwner;
  period: string;
  billing: BillingStats;
  properties: AdminProperty[];
};

export type AuditAction = "LockOwner" | "UnlockOwner" | "ResetPassword";

export type AuditLog = {
  id: string;
  at: string;
  adminName: string;
  action: AuditAction;
  targetId: string;
  targetName: string;
  detail: string | null;
  ip: string | null;
};

export type LoginResult =
  | "Success"
  | "WrongPassword"
  | "TemporarilyLocked"
  | "AccountLocked"
  | "EmailNotVerified";

export type LoginEvent = {
  id: string;
  at: string;
  result: LoginResult;
  method: "Password" | "Google";
  ip: string | null;
  userAgent: string | null;
};

export type AdminOverview = {
  owners: { total: number; active: number; pending: number; locked: number };
  properties: number;
  rooms: number;
  period: string;
  billing: BillingStats;
  newOwners: { month: string; count: number }[];
  recentOwners: AdminOwner[];
  recentActions: AuditLog[];
};

// ---- Gọi API ----

export const getOverview = () => api<AdminOverview>("/admin/overview", { auth: true });

export function listOwners(search: string, status: OwnerStatus | "all", page: number) {
  const query = new URLSearchParams({ page: String(page) });
  if (search) query.set("search", search);
  if (status !== "all") query.set("status", status);
  return api<Page<AdminOwner>>(`/admin/owners?${query}`, { auth: true });
}

export const getOwner = (id: string) => api<AdminOwnerDetail>(`/admin/owners/${id}`, { auth: true });

export const listOwnerLogins = (id: string, page: number) =>
  api<Page<LoginEvent>>(`/admin/owners/${id}/logins?page=${page}`, { auth: true });

export const lockOwner = (id: string, reason: string) =>
  api(`/admin/owners/${id}/lock`, { body: { reason }, auth: true });

export const unlockOwner = (id: string) => api(`/admin/owners/${id}/unlock`, { method: "POST", auth: true });

export const resetOwnerPassword = (id: string) =>
  api(`/admin/owners/${id}/reset-password`, { method: "POST", auth: true });

export const listAuditLogs = (page: number) => api<Page<AuditLog>>(`/admin/audit-logs?page=${page}`, { auth: true });
