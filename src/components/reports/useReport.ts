"use client";

import { useCallback, useEffect, useState } from "react";
import { toApiError, type ApiError } from "@/lib/api";
import { listDebts, type DebtList } from "@/lib/invoices";
import { getReport, type Report } from "@/lib/reports";

/** Báo cáo của kỳ và công nợ hiện tại. data null: đang tải. */
export function useReport(propertyId: string, month: string) {
  const [result, setResult] = useState<{ report: Report; debts: DebtList; key: string } | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const key = `${propertyId}:${month}`;

  const reload = useCallback(
    () =>
      Promise.all([getReport(propertyId, month), listDebts(propertyId)]).then(
        ([report, debts]) => {
          setResult({ report, debts, key: `${propertyId}:${month}` });
          setError(null);
        },
        (e) => setError(toApiError(e)),
      ),
    [propertyId, month],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  // Không hiện số của kỳ cũ trong lúc tải kỳ mới.
  return { data: result?.key === key ? result : null, error, reload };
}
