import { api } from "./api";

// ---- Kiểu dữ liệu ----

export type MeterKind = "Electricity" | "Water";

export type Meter = {
  previousValue: number | null;
  /** true: số cũ lấy từ kỳ trước, không sửa được. */
  previousFromLastPeriod: boolean;
  /** null: kỳ này chưa nhập. */
  currentValue: number | null;
  consumption: number | null;
  /** Trung bình các kỳ gần nhất, null nếu chưa có kỳ nào. */
  averageConsumption: number | null;
  oldMeterFinal: number | null;
  newMeterStart: number | null;
  note: string | null;
};

export type ReadingRoom = {
  roomId: string;
  roomCode: string;
  tenantName: string | null;
  electricity: Meter;
  water: Meter;
};

export type ReadingSheet = {
  period: string;
  /** false: nhà không tính nước theo đồng hồ. */
  needsWater: boolean;
  rooms: ReadingRoom[];
};

export type ReadingInput = {
  roomId: string;
  kind: MeterKind;
  previousValue: number | null;
  currentValue: number;
  oldMeterFinal: number | null;
  newMeterStart: number | null;
  note: string | null;
};

export const meterLabels: Record<MeterKind, { name: string; unit: string }> = {
  Electricity: { name: "Điện", unit: "kWh" },
  Water: { name: "Nước", unit: "m³" },
};

// ---- Gọi API ----

/** `month` dạng yyyy-mm. */
export const getReadings = (propertyId: string, month: string) =>
  api<ReadingSheet>(`/properties/${propertyId}/readings?period=${month}-01`, { auth: true });

export const saveReadings = (propertyId: string, month: string, readings: ReadingInput[]) =>
  api<ReadingSheet>(`/properties/${propertyId}/readings`, {
    method: "PUT",
    body: { period: `${month}-01`, readings },
    auth: true,
  });
