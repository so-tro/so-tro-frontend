"use client";

import { useState } from "react";
import { Cell, CalendarIcon, PopupFrame, StepButton } from "./calendar";
import { usePopover } from "./usePopover";

/** Tháng hiện tại của máy, dạng yyyy-mm. */
export function thisMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** "2026-11-01" hoặc "2026-11" thành "11/2026". */
export const formatMonth = (value: string) => `${value.slice(5, 7)}/${value.slice(0, 4)}`;

const months = Array.from({ length: 12 }, (_, index) => index + 1);

/** Ô chọn kỳ, không cho chọn tháng chưa tới. Bấm để mở bảng 12 tháng, chuyển năm bằng mũi tên. */
export function MonthPicker({ value, onChange }: { value: string; onChange: (month: string) => void }) {
  // ---- State ----
  const { open, setOpen, ref } = usePopover();
  /** Năm đang xem trong bảng, tách khỏi giá trị để lật năm mà chưa chọn. */
  const [year, setYear] = useState(Number(value.slice(0, 4)));
  const max = thisMonth();
  const maxYear = Number(max.slice(0, 4));

  // ---- Xử lý sự kiện ----
  function toggle() {
    if (!open) setYear(Number(value.slice(0, 4)));
    setOpen(!open);
  }

  function choose(month: number) {
    onChange(`${year}-${String(month).padStart(2, "0")}`);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      {/* Nút mở */}
      <button
        type="button"
        aria-label="Kỳ"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
        className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm font-semibold focus-visible:border-primary focus-visible:outline-none"
      >
        Tháng {formatMonth(value)}
        <CalendarIcon />
      </button>

      {/* Bảng 12 tháng của một năm */}
      {open && (
        <PopupFrame align="right" label="Chọn kỳ">
          <div className="mb-2 flex items-center justify-between">
            <StepButton direction="prev" label="Năm trước" onClick={() => setYear(year - 1)} />
            <span className="text-sm font-bold">{year}</span>
            <StepButton direction="next" label="Năm sau" disabled={year >= maxYear} onClick={() => setYear(year + 1)} />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {months.map((month) => {
              const key = `${year}-${String(month).padStart(2, "0")}`;
              return (
                <Cell
                  key={month}
                  className="h-11"
                  selected={key === value}
                  today={key === max}
                  disabled={key > max}
                  onClick={() => choose(month)}
                >
                  Tháng {month}
                </Cell>
              );
            })}
          </div>
        </PopupFrame>
      )}
    </div>
  );
}
