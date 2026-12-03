"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell, PageTitle } from "@/components/auth/AuthShell";
import { Field, MailIcon, Notice, SubmitButton } from "@/components/ui/form";
import { api, ApiError } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api("/auth/forgot-password", { body: { email } });
      setSent(true);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Có lỗi xảy ra.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell topLink={{ text: "Nhớ mật khẩu rồi?", href: "/login", label: "Đăng nhập" }}>
      <Link href="/login" className="text-sm font-semibold text-primary-ink">
        ← Quay lại đăng nhập
      </Link>
      <PageTitle
        title="Quên mật khẩu?"
        subtitle="Nhập email đã đăng ký. Chúng tôi sẽ gửi đường dẫn để bạn đặt lại mật khẩu."
      />
      <form onSubmit={onSubmit} className="flex flex-col gap-[18px]" noValidate>
        {error && <Notice tone="error">{error}</Notice>}
        <Field
          label="Email"
          icon={<MailIcon />}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="chu.tro@example.com"
          required
        />
        <SubmitButton loading={loading}>Gửi đường dẫn đặt lại</SubmitButton>
      </form>
      {sent && (
        <Notice tone="success">
          Nếu email tồn tại trong hệ thống, chúng tôi đã gửi đường dẫn đặt lại. Kiểm tra hộp thư của bạn, đường
          dẫn có hiệu lực trong 30 phút.
        </Notice>
      )}
    </AuthShell>
  );
}
