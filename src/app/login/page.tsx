"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthShell, PageTitle } from "@/components/auth/AuthShell";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { useGoogleSignIn } from "@/components/auth/useGoogleSignIn";
import { Field, MailIcon, Notice, PasswordField, SubmitButton } from "@/components/auth/ui";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [resent, setResent] = useState(false);
  const google = useGoogleSignIn(() => router.replace("/"));

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setResent(false);
    setLoading(true);
    try {
      await login(identifier, password);
      router.replace("/");
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError(0, undefined, "Có lỗi xảy ra."));
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (!identifier.includes("@")) return;
    await api("/auth/resend-verification", { body: { email: identifier.trim() } }).catch(() => {});
    setResent(true);
  }

  return (
    <AuthShell topLink={{ text: "Chưa có tài khoản?", href: "/register", label: "Đăng ký miễn phí" }}>
      <PageTitle title="Chào mừng quay lại" subtitle="Đăng nhập để xem kỳ thu tiền tháng này." />
      <form onSubmit={onSubmit} className="flex flex-col gap-[18px]" noValidate>
        {error && (
          <Notice tone={error.code === "email_not_verified" ? "warn" : "error"}>
            {error.message}
            {error.code === "email_not_verified" && identifier.includes("@") && (
              <>
                {" "}
                {resent ? (
                  "Đã gửi lại email xác thực."
                ) : (
                  <button type="button" onClick={resend} className="font-semibold underline">
                    Gửi lại email xác thực
                  </button>
                )}
              </>
            )}
          </Notice>
        )}
        <Field
          label="Email hoặc số điện thoại"
          icon={<MailIcon />}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          autoComplete="username"
          placeholder="chu.tro@example.com"
          required
        />
        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <div className="flex justify-end text-sm">
          <Link href="/forgot-password" className="font-semibold text-primary-ink">
            Quên mật khẩu?
          </Link>
        </div>
        <SubmitButton loading={loading}>Đăng nhập</SubmitButton>
      </form>

      {google.error && <Notice tone="error">{google.error}</Notice>}
      {google.needsTerms ? (
        <Notice tone="warn">
          Email này chưa có tài khoản Sổ Trọ. Tiếp tục nghĩa là bạn đồng ý với điều khoản sử dụng và chính sách
          bảo mật.{" "}
          <button
            type="button"
            onClick={google.acceptTermsAndSignIn}
            disabled={google.loading}
            className="font-semibold underline"
          >
            Đồng ý và tạo tài khoản
          </button>
        </Notice>
      ) : (
        <GoogleButton onCredential={google.signIn} />
      )}
    </AuthShell>
  );
}
