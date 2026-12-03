import { api } from "./api";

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
export type CheckoutInput = { endDate: string; depositRefund: number; note: string };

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

// API trả 204 khi trả phòng.
export const checkout = (tenantId: string, input: CheckoutInput) =>
  api(`/tenants/${tenantId}/checkout`, { body: input, auth: true });
