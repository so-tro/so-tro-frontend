"use client";

import { meterLabels, type Meter, type MeterKind } from "@/lib/readings";
import { evaluate, type MeterDraft } from "./draft";

/** Ô nhập số của một đồng hồ trong một phòng: số cũ, số mới, số đã dùng. */
export function MeterInput({
  roomCode,
  kind,
  meter,
  draft,
  locked,
  onChange,
  onReplace,
}: {
  roomCode: string;
  kind: MeterKind;
  meter: Meter;
  draft: MeterDraft;
  /** Đã phát hành hóa đơn: chỉ xem. */
  locked: boolean;
  onChange: (draft: MeterDraft) => void;
  onReplace: () => void;
}) {
  const { name, unit } = meterLabels[kind];
  const { consumption, error, high } = evaluate(draft, meter);
  const label = `${name} phòng ${roomCode}`;
  const box = "disabled:opacity-60 w-full min-w-0 rounded-[10px] border bg-page px-2.5 py-2 text-[15px] text-ink outline-none focus:border-primary";

  /** Enter nhảy sang cùng loại đồng hồ của phòng kế tiếp. */
  function focusNext(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const inputs = [...document.querySelectorAll<HTMLInputElement>(`input[data-meter="${kind}"]`)];
    inputs[inputs.indexOf(e.currentTarget) + 1]?.focus();
  }

  return (
    <div className="min-w-0">
      <div className="mb-1 text-[13px] font-semibold xl:hidden">{name}</div>
      <div className="grid grid-cols-3 items-center gap-2">
        {/* Số cũ: chỉ gõ được ở kỳ đầu tiên */}
        {meter.previousFromLastPeriod ? (
          <span className="text-[15px] text-muted" aria-label={`Số cũ ${label}`}>
            {draft.previous}
          </span>
        ) : (
          <input
            inputMode="decimal"
            aria-label={`Số cũ ${label}`}
            placeholder="Số cũ"
            disabled={locked}
            value={draft.previous}
            onChange={(e) => onChange({ ...draft, previous: e.target.value })}
            className={`${box} border-line`}
          />
        )}

        {/* Số mới */}
        <input
          inputMode="decimal"
          data-meter={kind}
          aria-label={`Số mới ${label}`}
          aria-invalid={error ? true : undefined}
          placeholder="Số mới"
          disabled={locked}
          value={draft.current}
          onChange={(e) => onChange({ ...draft, current: e.target.value })}
          onKeyDown={focusNext}
          className={`${box} ${error ? "border-danger" : high ? "border-warn" : "border-line"}`}
        />

        {/* Số đã dùng */}
        <span className="text-[15px] font-semibold">
          {consumption === null ? "–" : `${consumption.toLocaleString("vi-VN")} ${unit}`}
        </span>
      </div>

      {/* Lỗi, cảnh báo và nút thay đồng hồ */}
      <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs">
        {error && <span className="text-danger">{error}</span>}
        {high && (
          <span className="text-warn">
            Cao bất thường (trung bình {meter.averageConsumption?.toLocaleString("vi-VN")} {unit})
          </span>
        )}
        {!locked && (
          <button type="button" onClick={onReplace} className="text-primary-ink">
            {draft.replacement ? "Đã thay đồng hồ · Sửa" : "Thay đồng hồ"}
          </button>
        )}
      </div>
    </div>
  );
}
