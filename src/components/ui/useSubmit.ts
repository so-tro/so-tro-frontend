"use client";

import { useState } from "react";
import { toApiError, type ApiError } from "@/lib/api";

/** Trạng thái chung khi gửi dữ liệu: đang gửi và lỗi trả về. */
export function useSubmit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  async function run(action: () => Promise<void>) {
    setError(null);
    setLoading(true);
    try {
      await action();
    } catch (e) {
      setError(toApiError(e));
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, run };
}
