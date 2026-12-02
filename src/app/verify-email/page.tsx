"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AuthShell, PageTitle } from "@/components/auth/AuthShell";
import { Notice } from "@/components/auth/ui";
import { api, ApiError } from "@/lib/api";

function VerifyEmail() {
  const token = useSearchParams().get("token");
  const [state, setState] = useState<{ status: "loading" | "ok" | "error"; message?: string }>({
    status: token ? "loading" : "error",
    message: token ? undefined : "Link xác thực bị thiếu hoặc không đúng.",
  });
  // Mã chỉ dùng được một lần, tránh gọi lặp khi React chạy effect hai lần ở chế độ dev.
  const called = useRef(false);

  useEffect(() => {
    if (!token || called.current) return;
    called.current = true;
    api("/auth/verify-email", { body: { token } })
      .then(() => setState({ status: "ok" }))
      .catch((e) =>
        setState({ status: "error", message: e instanceof ApiError ? e.message : "Có lỗi xảy ra." }),
      );
  }, [token]);

  return (
    <>
      <PageTitle
        title="Xác thực email"
        subtitle={state.status === "loading" ? "Đang xác thực…" : "Kết quả xác thực tài khoản của bạn."}
      />
      {state.status === "ok" && (
        <>
          <Notice tone="success">Email đã được xác thực. Bạn có thể đăng nhập ngay.</Notice>
          <Link
            href="/login"
            className="rounded-xl bg-primary px-4 py-3.5 text-center text-[15px] font-semibold text-white"
          >
            Đăng nhập
          </Link>
        </>
      )}
      {state.status === "error" && (
        <>
          <Notice tone="error">{state.message}</Notice>
          <Link href="/login" className="text-sm font-semibold text-primary-ink">
            Về trang đăng nhập để gửi lại email xác thực
          </Link>
        </>
      )}
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthShell topLink={{ text: "Đã có tài khoản?", href: "/login", label: "Đăng nhập" }}>
      <Suspense>
        <VerifyEmail />
      </Suspense>
    </AuthShell>
  );
}
