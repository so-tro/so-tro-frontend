import { api } from "./api";
import type { Invoice } from "./invoices";
import type { ReadingInput } from "./readings";

// ---- Kiểu dữ liệu ----

export type Tenancy = {
  tenantId: string;
  fullName: string;
  phone: string | null;
  occupants: number;
  startDate: string;
  rentAmount: number;
  depositAmount: number;
};

export type Room = {
  id: string;
  propertyId: string;
  code: string;
  floor: number;
  baseRent: number;
  /** null: phòng trống. */
  tenancy: Tenancy | null;
};

export type RoomInput = { code: string; floor: number; baseRent: number };
export type BulkRoomInput = { floors: number; roomsPerFloor: number; baseRent: number };
export type TenancyInput = Omit<Tenancy, "tenantId" | "phone"> & { phone: string };
export type CheckoutInput = {
  endDate: string;
  depositDeducted: number;
  depositRefund: number;
  note: string;
  /** Trả phòng mà không lập hóa đơn cuối. */
  skipInvoice: boolean;
  readings: ReadingInput[];
};

export type CheckoutResult = {
  invoice: Invoice | null;
  /** Hóa đơn tháng cuối đã phát hành từ trước. */
  alreadyIssued: boolean;
  /** Khách còn nợ trước khi trừ cọc. */
  owing: number;
  deposit: number;
  deducted: number;
  refund: number;
  kept: number;
  warning: string | null;
};

// ---- Phòng ----

export const listRooms = (propertyId: string) =>
  api<Room[]>(`/properties/${propertyId}/rooms`, { auth: true });

export const createRoom = (propertyId: string, input: RoomInput) =>
  api<Room>(`/properties/${propertyId}/rooms`, { body: input, auth: true });

export const createRoomsBulk = (propertyId: string, input: BulkRoomInput) =>
  api<{ created: number; skipped: number }>(`/properties/${propertyId}/rooms/bulk`, { body: input, auth: true });

export const updateRoom = (id: string, input: RoomInput) =>
  api<Room>(`/rooms/${id}`, { method: "PUT", body: input, auth: true });

export const deleteRoom = (id: string) => api(`/rooms/${id}`, { method: "DELETE", auth: true });

// ---- Khách thuê ----

export const moveIn = (roomId: string, input: TenancyInput) =>
  api<Room>(`/rooms/${roomId}/tenants`, { body: input, auth: true });

export const updateTenancy = (tenantId: string, input: TenancyInput) =>
  api<Room>(`/tenants/${tenantId}`, { method: "PUT", body: input, auth: true });

/** Tính thử hóa đơn cuối và tiền cọc, không lưu gì. */
export const previewCheckout = (tenantId: string, input: CheckoutInput) =>
  api<CheckoutResult>(`/tenants/${tenantId}/checkout/preview`, { body: input, auth: true });

export const checkout = (tenantId: string, input: CheckoutInput) =>
  api<CheckoutResult>(`/tenants/${tenantId}/checkout`, { body: input, auth: true });
