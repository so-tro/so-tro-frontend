"use client";

import { useState } from "react";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";

/**
 * Xử lý đăng nhập Google. Nếu Google tạo tài khoản mới mà người dùng chưa đồng ý điều khoản
 * thì giữ lại ID token và chờ họ tick đồng ý rồi gửi lại.
 */
export function useGoogleSignIn(onSuccess: () => void) {
  const { loginWithGoogle } = useAuth();
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(idToken: string, acceptTerms: boolean) {
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle(idToken, acceptTerms);
      onSuccess();
    } catch (e) {
      if (e instanceof ApiError && e.code === "terms_required") {
        setPendingToken(idToken);
      } else {
        setPendingToken(null);
        setError(e instanceof ApiError ? e.message : "Đăng nhập Google thất bại.");
      }
    } finally {
      setLoading(false);
    }
  }

  return {
    error,
    loading,
    needsTerms: pendingToken !== null,
    signIn: (idToken: string) => submit(idToken, false),
    acceptTermsAndSignIn: () => pendingToken && submit(pendingToken, true),
  };
}
