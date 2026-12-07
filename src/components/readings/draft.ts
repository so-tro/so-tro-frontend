import type { Meter, MeterKind, ReadingInput, ReadingRoom, ReadingSheet } from "@/lib/readings";

// Số đang gõ trên bảng chốt số, giữ dạng chữ cho đến khi lưu.

/** Thông tin thay đồng hồ. */
export type Replacement = { oldFinal: string; newStart: string; note: string };

export type MeterDraft = { previous: string; current: string; replacement: Replacement | null };

/** Khóa là `meterKey(roomId, kind)`. */
export type Drafts = Record<string, MeterDraft>;

// Cao hơn trung bình từng này lần thì cảnh báo.
const HIGH_RATIO = 1.5;

export const meterKey = (roomId: string, kind: MeterKind) => `${roomId}:${kind}`;

export const meterOf = (room: ReadingRoom, kind: MeterKind): Meter =>
  kind === "Electricity" ? room.electricity : room.water;

export const kindsOf = (sheet: ReadingSheet): MeterKind[] =>
  sheet.needsWater ? ["Electricity", "Water"] : ["Electricity"];

const toText = (value: number | null) => (value === null ? "" : String(value).replace(".", ","));

/** Đọc số gõ tay, cho phép một chữ số thập phân. Trả null nếu không phải số. */
export const parseValue = (text: string) =>
  /^\d+([.,]\d)?$/.test(text.trim()) ? Number(text.trim().replace(",", ".")) : null;

/** Bảng nháp ban đầu từ dữ liệu đã lưu. */
export function toDrafts(sheet: ReadingSheet): Drafts {
  const drafts: Drafts = {};
  for (const room of sheet.rooms)
    for (const kind of kindsOf(sheet)) {
      const meter = meterOf(room, kind);
      drafts[meterKey(room.roomId, kind)] = {
        previous: toText(meter.previousValue),
        current: toText(meter.currentValue),
        replacement:
          meter.oldMeterFinal === null
            ? null
            : {
                oldFinal: toText(meter.oldMeterFinal),
                newStart: toText(meter.newMeterStart),
                note: meter.note ?? "",
              },
      };
    }
  return drafts;
}

export const isChanged = (a: MeterDraft, b: MeterDraft) => JSON.stringify(a) !== JSON.stringify(b);

/** Số đã dùng và lỗi của một đồng hồ. Cùng quy tắc với backend. */
export function evaluate(draft: MeterDraft, meter: Meter) {
  const none = { consumption: null, error: null, high: false };
  const fail = (error: string) => ({ ...none, error });

  if (!draft.current.trim())
    return meter.currentValue === null ? none : fail("Số đã lưu không để trống được.");

  const previous = parseValue(draft.previous);
  const current = parseValue(draft.current);
  if (previous === null) return fail("Nhập số cũ.");
  if (current === null) return fail("Số không hợp lệ.");

  let consumption = current - previous;
  if (draft.replacement) {
    const oldFinal = parseValue(draft.replacement.oldFinal);
    const newStart = parseValue(draft.replacement.newStart);
    if (oldFinal === null || newStart === null) return fail("Thiếu số của đồng hồ cũ hoặc mới.");
    if (oldFinal < previous || current < newStart) return fail("Số thay đồng hồ không hợp lý.");
    consumption = oldFinal - previous + (current - newStart);
  }
  if (consumption < 0) return fail("Nhỏ hơn số cũ.");

  consumption = Math.round(consumption * 10) / 10;
  const average = meter.averageConsumption;
  return { consumption, error: null, high: !!average && consumption > average * HIGH_RATIO };
}

/** Đổi một đồng hồ đã hợp lệ thành dữ liệu gửi lên. */
export function toInput(roomId: string, kind: MeterKind, draft: MeterDraft): ReadingInput {
  const replacement = draft.replacement;
  return {
    roomId,
    kind,
    previousValue: parseValue(draft.previous),
    currentValue: parseValue(draft.current)!,
    oldMeterFinal: replacement ? parseValue(replacement.oldFinal) : null,
    newMeterStart: replacement ? parseValue(replacement.newStart) : null,
    note: replacement?.note || null,
  };
}
