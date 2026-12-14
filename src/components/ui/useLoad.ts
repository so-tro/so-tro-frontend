"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toApiError, type ApiError } from "@/lib/api";

/**
 * Tải dữ liệu khi mở trang và mỗi khi `fetch` đổi (bọc bằng useCallback). `data` là null khi đang tải lần đầu.
 * Chỉ nhận kết quả của lần gọi mới nhất, để câu trả lời cũ về muộn không đè lên.
 */
export function useLoad<T>(fetch: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const latest = useRef(0);

  const reload = useCallback(() => {
    const call = ++latest.current;
    return fetch().then(
      (result) => {
        if (call !== latest.current) return;
        setData(result);
        setError(null);
      },
      (e) => {
        if (call === latest.current) setError(toApiError(e));
      },
    );
  }, [fetch]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, reload };
}
