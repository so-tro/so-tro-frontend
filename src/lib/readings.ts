import { api } from "./api";
import { formatMoney, formatNumber } from "./format";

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

export type BillLine = {
  name: string;
  quantity: number;
  unit: string;
  /** null: không có một đơn giá chung, ví dụ điện bậc thang. */
  unitPrice: number | null;
  amount: number;
};

export type Bill = { lines: BillLine[]; total: number };

/** Mô tả cách ra số tiền của một dòng, ví dụ "120 kWh × 4.000đ". */
export function describeBillLine({ quantity, unit, unitPrice }: Omit<BillLine, "name" | "amount">) {
  if (unit === "xe" && quantity === 0) return "miễn phí";
  const amount = `${formatNumber(quantity)} ${unit}`;
  if (unitPrice !== null) return `${amount} × ${formatMoney(unitPrice)}`;
  return unit === "lần" ? "" : amount;
}

export type ReadingRoom = {
  roomId: string;
  roomCode: string;
  tenantName: string | null;
  electricity: Meter;
  water: Meter;
  /** Tính theo số đã lưu, null khi chưa đủ số hoặc chưa có giá. */
  bill: Bill | null;
  /** Đã phát hành hóa đơn kỳ này nên không sửa được số. */
  locked: boolean;
};

export type ReadingSheet = {
  period: string;
  /** false: nhà không tính nước theo đồng hồ. */
  needsWater: boolean;
  /** Khác null: cả nhà chưa tính được tiền, nội dung là lý do. */
  billingNotice: string | null;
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
