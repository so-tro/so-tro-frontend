"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AuthShell, PageTitle } from "@/components/auth/AuthShell";
import { Notice, PasswordField, PasswordStrength, SubmitButton } from "@/components/auth/ui";
import { api, ApiError } from "@/lib/api";

function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api("/auth/reset-password", { body: { token, newPassword: password } });
      setDone(true);
      setTimeout(() => router.replace("/login"), 2500);
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError(0, undefined, "Có lỗi xảy ra."));
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <>
        <PageTitle title="Link không hợp lệ" subtitle="Link đặt lại mật khẩu bị thiếu hoặc không đúng." />
        <Link href="/forgot-password" className="text-sm font-semibold text-primary-ink">
          Yêu cầu link mới
        </Link>
      </>
    );
  }

  return (
    <>
      <PageTitle title="Đặt lại mật khẩu" subtitle="Nhập mật khẩu mới cho tài khoản của bạn." />
      {done ? (
        <Notice tone="success">Đã đặt lại mật khẩu. Đang chuyển đến trang đăng nhập…</Notice>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-[18px]" noValidate>
          {error && (
            <Notice tone="error">
              {error.message}{" "}
              {error.code === "invalid_token" && (
                <Link href="/forgot-password" className="font-semibold underline">
                  Yêu cầu link mới
                </Link>
              )}
            </Notice>
          )}
          <PasswordField
            label="Mật khẩu mới"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hint="Từ 8 ký tự, gồm cả chữ và số."
            autoComplete="new-password"
            required
          />
          <PasswordStrength password={password} />
          <SubmitButton loading={loading}>Đặt lại mật khẩu</SubmitButton>
        </form>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell topLink={{ text: "Nhớ mật khẩu rồi?", href: "/login", label: "Đăng nhập" }}>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
