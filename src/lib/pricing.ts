import { api } from "./api";

// ---- Kiểu dữ liệu ----

export type ElectricityMode = "Flat" | "Tiered";
export type WaterMode = "PerCubicMeter" | "PerPerson" | "PerRoom";
export type FeeType = "PerRoom" | "PerPerson" | "PerVehicle";

export type PricingConfig = {
  /** Ngày đầu kỳ, dạng yyyy-mm-dd. */
  effectiveFrom: string;
  electricityMode: ElectricityMode;
  electricityPrice: number;
  vatPercent: number;
  waterMode: WaterMode;
  waterPrice: number;
  waterMinimum: number;
  invoiceDueDay: number;
  roundToThousand: boolean;
};

export type PricingInput = PricingConfig & { bankAccountId: string | null };

export type Tariff = {
  name: string;
  effectiveFrom: string;
  tiers: { tierNo: number; upToKwh: number | null; unitPrice: number }[];
};

export type Pricing = {
  /** null: nhà chưa lưu giá lần nào. */
  config: PricingConfig | null;
  bankAccountId: string | null;
  tariff: Tariff | null;
};

export type ServiceFeeInput = { name: string; feeType: FeeType; amount: number };
export type ServiceFee = ServiceFeeInput & { id: string };

export const feeTypeLabels: Record<FeeType, string> = {
  PerRoom: "Theo phòng",
  PerPerson: "Theo người",
  PerVehicle: "Theo xe",
};

// ---- Giá điện nước ----

export const getPricing = (propertyId: string) =>
  api<Pricing>(`/properties/${propertyId}/tariffs`, { auth: true });

export const savePricing = (propertyId: string, input: PricingInput) =>
  api<Pricing>(`/properties/${propertyId}/tariffs`, { method: "PUT", body: input, auth: true });

// ---- Phí dịch vụ ----

export const listServiceFees = (propertyId: string) =>
  api<ServiceFee[]>(`/properties/${propertyId}/service-fees`, { auth: true });

export const createServiceFee = (propertyId: string, input: ServiceFeeInput) =>
  api<ServiceFee>(`/properties/${propertyId}/service-fees`, { body: input, auth: true });

export const updateServiceFee = (id: string, input: ServiceFeeInput) =>
  api<ServiceFee>(`/service-fees/${id}`, { method: "PUT", body: input, auth: true });

export const deleteServiceFee = (id: string) => api(`/service-fees/${id}`, { method: "DELETE", auth: true });
