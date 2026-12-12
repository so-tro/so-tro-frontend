"use client";

import Link from "next/link";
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

/** Khối nội dung có viền và tiêu đề. */
export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-3.5 rounded-2xl border border-line bg-surface p-5">
      <h2 className="text-[17px] font-bold">{title}</h2>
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

/** Ô số liệu: nhãn, con số lớn, chú thích. */
export function StatCard({ label, value, note }: { label: string; value: React.ReactNode; note?: string }) {
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="text-[13px] text-muted">{label}</div>
      <div className="mt-1 break-words text-xl font-bold sm:text-[26px]">{value}</div>
      {note && <div className="mt-1 text-[13px] text-muted">{note}</div>}
    </section>
  );
}

/** Một dòng bấm được trong danh sách: tên, mô tả và giá trị bên phải. */
export function ListRow({
  title,
  description,
  value,
  onClick,
}: {
  title: string;
  description: string;
  value?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 border-t border-line pt-3 text-left"
    >
      <span className="min-w-0 break-words">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-[13px] text-muted">{description}</span>
      </span>
      <span className="flex shrink-0 items-center gap-3 text-sm font-semibold">
        {value}
        <span aria-hidden="true" className="text-muted">
          ›
        </span>
      </span>
    </button>
  );
}

// ---- Nút ----

const variants = {
  primary: "bg-primary text-white",
  soft: "bg-primary-soft text-primary-ink",
  outline: "border border-line bg-surface",
  danger: "bg-danger-soft text-danger",
  // Hai kiểu dưới dùng trên nền xanh đậm (dải quảng cáo), không đổi theo giao diện tối.
  white: "bg-white text-[#1D4ED8]",
  glass: "border border-white/40 bg-white/10 text-white",
};

const sizes = {
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

const buttonBase = "rounded-xl font-semibold";

/** Link chuyển trang có hình dạng nút bấm. */
export function LinkButton({
  variant = "outline",
  size = "md",
  className = "",
  ...props
}: React.ComponentProps<typeof Link> & { variant?: keyof typeof variants; size?: keyof typeof sizes }) {
  return (
    <Link
      {...props}
      className={`inline-block text-center ${buttonBase} ${sizes[size]} ${variants[variant]} ${className}`}
    />
  );
}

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
      className={`${buttonBase} ${sizes.md} disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  );
}
