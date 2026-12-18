"use client";

import { useEffect, useRef } from "react";

// Các mảnh dùng chung của DatePicker và MonthPicker: icon, nút chuyển tháng, ô chọn.

const iconProps = {
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Icon tờ lịch ở nút mở. */
export const CalendarIcon = () => (
  <svg {...iconProps} className="shrink-0 text-muted">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18 M8 3v4 M16 3v4" />
  </svg>
);

/** Nút mũi tên chuyển tháng hoặc năm. */
export function StepButton({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  label: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-page disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
    >
      <svg {...iconProps} width={18} height={18}>
        <path d={direction === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

/** Một ô chọn trong lịch (ngày hoặc tháng). */
export function Cell({
  selected,
  today,
  disabled,
  onClick,
  className = "",
  children,
}: {
  selected?: boolean;
  today?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-current={today ? "date" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={`flex items-center justify-center rounded-lg text-sm font-semibold ${
        selected
          ? "bg-primary text-white"
          : today
            ? "border border-primary text-primary-ink hover:bg-primary-soft"
            : "hover:bg-primary-soft"
      } disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * Khung của lịch. Mặc định nổi lên dưới nút mở (`align` chọn mép bám); `inline` thì bung ngay trong dòng,
 * dùng trong hộp thoại có giới hạn chiều cao để lịch không bị cắt.
 */
export function PopupFrame({
  align = "left",
  inline = false,
  label,
  children,
}: {
  align?: "left" | "right";
  inline?: boolean;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Bung trong dòng có thể nằm dưới mép hộp thoại, nên cuộn cho thấy đủ.
  useEffect(() => {
    if (inline) ref.current?.scrollIntoView({ block: "nearest" });
  }, [inline]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={label}
      className={`mt-1.5 w-[296px] rounded-xl border border-line bg-surface p-3 text-ink shadow-lg ${
        inline
          ? "relative max-w-full"
          : `absolute top-full z-30 max-w-[calc(100vw-2rem)] ${align === "right" ? "right-0" : "left-0"}`
      }`}
    >
      {children}
    </div>
  );
}
