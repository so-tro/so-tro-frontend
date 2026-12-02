"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthShell, PageTitle } from "@/components/auth/AuthShell";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { useGoogleSignIn } from "@/components/auth/useGoogleSignIn";
import {
  Field,
  MailIcon,
  Notice,
  PasswordField,
  PasswordStrength,
  PhoneIcon,
  SubmitButton,
  UserIcon,
} from "@/components/auth/ui";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", password: "" });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const google = useGoogleSignIn(() => router.replace("/"));

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));
  const fieldError = (name: string) => error?.fieldErrors[name]?.[0];

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api("/auth/register", {
        body: {
          fullName: form.fullName,
          phone: form.phone.trim() || null,
          email: form.email,
          password: form.password,
          acceptTerms,
        },
      });
      setSentTo(form.email.trim());
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError(0, undefined, "Có lỗi xảy ra."));
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (!sentTo) return;
    await api("/auth/resend-verification", { body: { email: sentTo } }).catch(() => {});
    setResent(true);
  }

  if (sentTo) {
    return (
      <AuthShell topLink={{ text: "Đã có tài khoản?", href: "/login", label: "Đăng nhập" }}>
        <PageTitle title="Kiểm tra hộp thư của bạn" subtitle={`Chúng tôi đã gửi link xác thực đến ${sentTo}.`} />
        <Notice tone="success">Bấm vào link trong email để kích hoạt tài khoản. Link có hiệu lực trong 24 giờ.</Notice>
        <p className="text-sm text-muted">
          Không thấy email?{" "}
          {resent ? (
            "Đã gửi lại, vui lòng chờ ít phút."
          ) : (
            <button type="button" onClick={resend} className="font-semibold text-primary-ink">
              Gửi lại
            </button>
          )}
        </p>
        <Link href="/login" className="text-sm font-semibold text-primary-ink">
          Về trang đăng nhập
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell topLink={{ text: "Đã có tài khoản?", href: "/login", label: "Đăng nhập" }}>
      <PageTitle
        title="Tạo tài khoản chủ trọ"
        subtitle="Mất khoảng 2 phút. Sau đó bạn tạo nhà trọ đầu tiên và dùng thử miễn phí."
      />
      <form onSubmit={onSubmit} className="flex flex-col gap-[18px]" noValidate>
        {error && !Object.keys(error.fieldErrors).length && <Notice tone="error">{error.message}</Notice>}
        <div className="flex flex-wrap gap-3.5">
          <Field
            label="Họ và tên"
            icon={<UserIcon />}
            value={form.fullName}
            onChange={set("fullName")}
            error={fieldError("FullName") ?? fieldError("fullName")}
            autoComplete="name"
            required
          />
          <Field
            label="Số điện thoại"
            icon={<PhoneIcon />}
            value={form.phone}
            onChange={set("phone")}
            error={fieldError("phone") ?? fieldError("Phone")}
            autoComplete="tel"
            inputMode="tel"
            placeholder="Không bắt buộc"
          />
        </div>
        <Field
          label="Email"
          icon={<MailIcon />}
          type="email"
          value={form.email}
          onChange={set("email")}
          error={error?.code === "email_taken" ? error.message : (fieldError("Email") ?? fieldError("email"))}
          autoComplete="email"
          required
        />
        <PasswordField
          value={form.password}
          onChange={set("password")}
          error={fieldError("password") ?? fieldError("Password")}
          hint="Từ 8 ký tự, gồm cả chữ và số."
          autoComplete="new-password"
          required
        />
        <PasswordStrength password={form.password} />
        <label className="flex items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-1 h-4 w-4 accent-primary"
          />
          <span>
            Tôi đồng ý với <a href="#" className="font-semibold text-primary-ink">điều khoản sử dụng</a> và{" "}
            <a href="#" className="font-semibold text-primary-ink">chính sách bảo mật</a>
          </span>
        </label>
        {fieldError("accept_terms") && <Notice tone="error">{fieldError("accept_terms")}</Notice>}
        <SubmitButton loading={loading}>Tạo tài khoản</SubmitButton>
      </form>

      {google.error && <Notice tone="error">{google.error}</Notice>}
      <GoogleButton onCredential={(token) => google.signIn(token)} />
      {google.needsTerms && (
        <Notice tone="warn">
          Tiếp tục nghĩa là bạn đồng ý với điều khoản sử dụng và chính sách bảo mật.{" "}
          <button type="button" onClick={google.acceptTermsAndSignIn} className="font-semibold underline">
            Đồng ý và tạo tài khoản
          </button>
        </Notice>
      )}
    </AuthShell>
  );
}
