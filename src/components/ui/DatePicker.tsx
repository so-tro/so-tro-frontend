"use client";

import { useState } from "react";
import { formatDate, today as todayString } from "@/lib/format";
import { Cell, CalendarIcon, PopupFrame, StepButton } from "./calendar";
import { usePopover } from "./usePopover";

// Thứ hai là cột đầu, theo thói quen người Việt.
const weekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;

/** Các ô của một tháng: chỗ trống ở đầu cho đủ cột thứ, rồi các ngày. */
function monthCells(year: number, month: number): (number | null)[] {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  return [...Array<null>(offset).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)];
}

/**
 * Ô chọn ngày, giá trị dạng yyyy-mm-dd. Bấm để mở lịch tháng; `min`, `max` khóa các ngày ngoài khoảng.
 * Cùng kiểu với Field để đặt chung trong form.
 */
export function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  error?: string;
  hint?: string;
}) {
  // ---- State ----
  const { open, setOpen, ref } = usePopover();
  const today = todayString();
  /** Tháng đang xem trong lịch (tháng 0-11), tách khỏi giá trị để lật tháng mà chưa chọn. */
  const [view, setView] = useState(() => parse(value || today));

  const outOfRange = (key: string) => (min !== undefined && key < min) || (max !== undefined && key > max);
  // Không lật tới tháng mà mọi ngày đều bị khóa.
  const canPrev = min === undefined || toKey(view.year, view.month, 1) > min;
  const canNext = max === undefined || toKey(view.year, view.month + 1, 1) <= max;

  // ---- Xử lý sự kiện ----
  function toggle() {
    if (!open) setView(parse(value || today));
    setOpen(!open);
  }

  function step(delta: number) {
    const date = new Date(view.year, view.month + delta, 1);
    setView({ year: date.getFullYear(), month: date.getMonth() });
  }

  function choose(key: string) {
    onChange(key);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="text-[13px] font-semibold in-data-app:font-medium in-data-app:text-muted">{label}</span>

      {/* Nút mở, hiện ngày đang chọn */}
      <button
        type="button"
        aria-label={`${label}: ${value ? formatDate(value) : "chưa chọn"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
        className={`box-border flex w-full items-center justify-between gap-2 rounded-xl border bg-surface px-3.5 py-3 text-left text-[15px] font-normal in-data-app:bg-page focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 ${
          error ? "border-danger" : "border-line"
        }`}
      >
        <span className={value ? "" : "text-muted"}>{value ? formatDate(value) : "Chọn ngày"}</span>
        <CalendarIcon />
      </button>

      {/* Lịch tháng */}
      {open && (
        <PopupFrame inline label={label}>
          <div className="mb-2 flex items-center justify-between">
            <StepButton direction="prev" label="Tháng trước" disabled={!canPrev} onClick={() => step(-1)} />
            <span className="text-sm font-bold">
              Tháng {view.month + 1}/{view.year}
            </span>
            <StepButton direction="next" label="Tháng sau" disabled={!canNext} onClick={() => step(1)} />
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center">
            {weekdays.map((weekday) => (
              <span key={weekday} className="py-1 text-xs font-semibold text-muted">
                {weekday}
              </span>
            ))}
            {monthCells(view.year, view.month).map((day, index) => {
              if (day === null) return <span key={`blank-${index}`} />;
              const key = toKey(view.year, view.month, day);
              return (
                <Cell
                  key={key}
                  className="mx-auto h-9 w-9"
                  selected={key === value}
                  today={key === today}
                  disabled={outOfRange(key)}
                  onClick={() => choose(key)}
                >
                  {day}
                </Cell>
              );
            })}
          </div>

          {/* Lối tắt về hôm nay */}
          <div className="mt-2 border-t border-line pt-2">
            <button
              type="button"
              disabled={outOfRange(today)}
              onClick={() => choose(today)}
              className="text-[13px] font-semibold text-primary-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Hôm nay
            </button>
          </div>
        </PopupFrame>
      )}

      {error ? (
        <span className="text-xs font-normal text-danger">{error}</span>
      ) : hint ? (
        <span className="text-xs font-normal text-muted">{hint}</span>
      ) : null}
    </div>
  );
}

/** "2026-12-05" thành năm và tháng (0-11) để dựng lịch. */
function parse(value: string) {
  return { year: Number(value.slice(0, 4)), month: Number(value.slice(5, 7)) - 1 };
}
