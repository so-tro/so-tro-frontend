"use client";

import { useParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { InvoiceLines } from "@/components/invoices/InvoiceLines";
import { AmountDue } from "@/components/invoices/AmountDue";
import { PublicInvoiceSkeleton } from "@/components/invoices/InvoiceSkeleton";
import { Notice } from "@/components/ui/form";
import { Button, Card, LoadError } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { toApiError, type ApiError } from "@/lib/api";
import { getPublicInvoice, type PublicInvoice } from "@/lib/invoices";

/** Trang người thuê mở từ link, không cần đăng nhập. */
export default function PublicInvoicePage() {
  return (
    // useParams cần Suspense.
    <Suspense>
      <PublicInvoiceView />
    </Suspense>
  );
}

/** Tải và hiện hóa đơn theo mã trong link. */
function PublicInvoiceView() {
  // ---- State ----
  const { token } = useParams<{ token: string }>();
  const [invoice, setInvoice] = useState<PublicInvoice | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      getPublicInvoice(token).then(
        (result) => {
          setInvoice(result);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [token],
  );

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-4 print:max-w-none print:gap-2 print:p-0">
      {loadError ? (
        <LoadError message={loadError.message} onRetry={load} />
      ) : !invoice ? (
        <PublicInvoiceSkeleton />
      ) : (
        <>
          {/* Đầu hóa đơn */}
          <header>
            <div className="text-sm text-muted">{invoice.propertyName}</div>
            <h1 className="text-2xl font-bold">Hóa đơn tháng {formatMonth(invoice.period)}</h1>
            <div className="text-sm text-muted">
              Phòng {invoice.roomCode} · {invoice.tenantName} · Mã {invoice.code}
            </div>
          </header>

          {invoice.status === "Void" ? (
            <Notice tone="warn">Hóa đơn này đã hủy, bạn không cần thanh toán. Hãy hỏi chủ trọ hóa đơn mới.</Notice>
          ) : (
            <>
              {/* Số tiền và QR */}
              <AmountDue invoice={invoice} />

              {/* Các khoản */}
              <Card title="Chi tiết">
                <InvoiceLines lines={invoice.lines} total={invoice.total} paid={invoice.paidAmount} />
              </Card>

              <Button className="print:hidden" onClick={() => window.print()}>
                In hoặc lưu PDF
              </Button>
            </>
          )}
        </>
      )}
    </main>
  );
}
