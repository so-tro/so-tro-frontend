"use client";

import { useEffect, useRef } from "react";
import { Notice } from "./form";

// ---- Khung trang ----

/** Tiêu đề trang, mô tả ngắn và các nút bên phải. */
export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-[26px] font-bold">{title}</h1>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </header>
  );
}

/** Khung bên phải chứa form hoặc chi tiết. `scroll`: cuộn tới khi mở, cho màn hình hẹp. */
export function SidePanel({
  title,
  scroll = false,
  children,
}: {
  title: string;
  scroll?: boolean;
  children: React.ReactNode;
}) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scroll) section.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [scroll]);

  return (
    <section ref={section} className="rounded-2xl border border-line bg-surface p-5 lg:w-[360px] lg:shrink-0">
      <h2 className="mb-3 text-[17px] font-bold">{title}</h2>
      {children}
    </section>
  );
}

// ---- Hiển thị dữ liệu ----

/** Một dòng "nhãn .... giá trị", đặt trong thẻ <dl>. */
export function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3 border-t border-line py-2.5 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words text-right font-semibold">{value}</dd>
    </div>
  );
}

/** Khung nét đứt khi chưa có dữ liệu. */
export function EmptyState({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">{children}</div>;
}

/** Thông báo tải dữ liệu lỗi, kèm nút thử lại. */
export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Notice tone="error">
      {message}{" "}
      <button type="button" onClick={onRetry} className="font-semibold underline">
        Thử lại
      </button>
    </Notice>
  );
}

// ---- Nút ----

const variants = {
  primary: "bg-primary text-white",
  soft: "bg-primary-soft text-primary-ink",
  outline: "border border-line bg-surface",
  danger: "border border-line bg-surface text-danger",
};

/** Nút bấm thường (nút gửi form dùng SubmitButton). */
export function Button({
  variant = "outline",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  );
}
