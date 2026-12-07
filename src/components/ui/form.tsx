"use client";

import { useState } from "react";

type IconProps = { className?: string };

function Icon({ children, className }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);
export const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 018 0v3" />
  </Icon>
);
export const UserIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </Icon>
);
export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M11 18h2" />
  </Icon>
);
export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12l5 5L20 7" />
  </Icon>
);
export const AlertIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v5M12 16.5v.01" />
  </Icon>
);
const EyeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);
const EyeOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 5c6 0 10 7 10 7a17 17 0 01-3.2 3.9M6.6 6.6A17 17 0 002 12s4 7 10 7a9.7 9.7 0 004.4-1.1" />
  </Icon>
);

type FieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "className"> & {
  label: string;
  icon?: React.ReactNode;
  error?: string;
  hint?: string;
};

/** Ô nhập có nhãn, biểu tượng bên trái (tùy chọn) và thông báo lỗi bên dưới. */
export function Field({ label, icon, error, hint, ...input }: FieldProps) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-[13px] font-semibold in-data-app:font-medium in-data-app:text-muted">
      {label}
      <span className="relative block">
        {icon && <span className="absolute left-3.5 top-1/2 flex -translate-y-1/2 text-muted">{icon}</span>}
        <input
          {...input}
          aria-invalid={error ? true : undefined}
          className={`box-border w-full rounded-xl border bg-surface py-3 pr-3 text-[15px] font-normal text-ink outline-none in-data-app:bg-page focus:border-primary focus:ring-2 focus:ring-primary/25 ${
            icon ? "pl-[42px]" : "pl-3.5"
          } ${
            error ? "border-danger" : "border-line"
          }`}
        />
      </span>
      {error ? (
        <span className="text-xs font-normal text-danger">{error}</span>
      ) : hint ? (
        <span className="text-xs font-normal text-muted">{hint}</span>
      ) : null}
    </label>
  );
}

/** Ô mật khẩu có nút hiện/ẩn. */
export function PasswordField({
  label = "Mật khẩu",
  ...props
}: Omit<FieldProps, "icon" | "type" | "label"> & { label?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Field {...props} label={label} icon={<LockIcon />} type={visible ? "text" : "password"} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        className="absolute right-3 top-[34px] flex text-muted hover:text-ink"
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}

/** Nút gửi form. `compact`: cỡ nhỏ cho hàng nút trong hộp thoại. */
export function SubmitButton({
  loading,
  compact = false,
  children,
}: {
  loading: boolean;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`rounded-xl bg-primary px-4 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${
        compact ? "py-2.5 text-sm" : "py-3.5 text-[15px]"
      }`}
    >
      {loading ? "Đang xử lý…" : children}
    </button>
  );
}

/** Hộp thông báo: lỗi (đỏ), thành công (xanh) hoặc cảnh báo (vàng). */
export function Notice({
  tone,
  children,
}: {
  tone: "error" | "success" | "warn";
  children: React.ReactNode;
}) {
  const style = {
    error: "bg-danger-soft text-danger",
    success: "bg-ok-soft text-ok",
    warn: "bg-warn-soft text-warn",
  }[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-sm ${style}`}
    >
      <span className="mt-0.5 shrink-0">{tone === "success" ? <CheckIcon /> : <AlertIcon />}</span>
      <div>{children}</div>
    </div>
  );
}

/** Thanh đo độ mạnh mật khẩu theo thiết kế (4 nấc). */
export function PasswordStrength({ password }: { password: string }) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-zA-Z]/.test(password) && /\d/.test(password)) score++;
  if (password.length >= 12) score++;
  if (/[^a-zA-Z0-9]/.test(password) && /[A-Z]/.test(password)) score++;
  const labels = ["Quá ngắn", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"];
  const colors = ["bg-line", "bg-danger", "bg-warn", "bg-ok", "bg-ok"];
  if (!password) return null;
  return (
    <div className="flex items-center gap-1.5" aria-live="polite">
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= score ? colors[score] : "bg-line"}`} />
      ))}
      <span className="ml-1 w-20 text-xs text-muted">{labels[score]}</span>
    </div>
  );
}
