"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { InvoiceList } from "@/components/invoices/InvoiceList";
import { PublishDialog } from "@/components/invoices/PublishDialog";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { Notice } from "@/components/ui/form";
import { Button, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { formatMonth, MonthPicker, thisMonth } from "@/components/ui/MonthPicker";
import { useSubmit } from "@/components/ui/useSubmit";
import { toApiError, type ApiError } from "@/lib/api";
import { generateInvoices, issueAllInvoices, listInvoices, type InvoiceList as Data } from "@/lib/invoices";
import type { Property } from "@/lib/properties";

export default function InvoicesPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="lập hóa đơn">
        {(property) => (
          // useSearchParams cần Suspense khi build.
          <Suspense>
            <PropertyInvoices property={property} />
          </Suspense>
        )}
      </CurrentProperty>
    </AppShell>
  );
}

/** Hóa đơn của một nhà theo từng kỳ. */
function PropertyInvoices({ property }: { property: Property }) {
  // ---- State ----
  const router = useRouter();
  // Kỳ nằm trên địa chỉ, để quay lại từ trang chi tiết vẫn đúng kỳ.
  const month = useSearchParams().get("month") ?? thisMonth();
  /** null: đang tải. */
  const [data, setData] = useState<Data | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  const [publishing, setPublishing] = useState(false);
  const generate = useSubmit();

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      listInvoices(property.id, month).then(
        (result) => {
          setData(result);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [property.id, month],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---- Số liệu ----
  const ready = !loadError && data?.period === `${month}-01`;
  const drafts = ready ? data.invoices.filter((invoice) => invoice.status === "Draft") : [];
  const outdated = drafts.some((invoice) => invoice.outdated);
  const canGenerate = ready && !data.billingNotice && (data.pendingRooms > 0 || drafts.length > 0);

  return (
    <>
      {/* Tiêu đề, chọn kỳ và thao tác cả nhà */}
      <PageHeader title={`Hóa đơn kỳ ${formatMonth(month)}`} subtitle={property.name}>
        <MonthPicker value={month} onChange={(next) => router.replace(`/invoices?month=${next}`)} />
        <Button
          variant={drafts.length === 0 || outdated ? "primary" : "outline"}
          disabled={!canGenerate || generate.loading}
          onClick={() => generate.run(async () => setData(await generateInvoices(property.id, month)))}
        >
          {drafts.length > 0 ? "Cập nhật nháp" : "Tạo hóa đơn nháp"}
        </Button>
        {drafts.length > 0 && (
          <Button variant="primary" disabled={outdated} onClick={() => setPublishing(true)}>
            Phát hành {drafts.length} hóa đơn
          </Button>
        )}
      </PageHeader>

      {/* Thông báo */}
      {generate.error && <Notice tone="error">{generate.error.message}</Notice>}
      {ready && data.billingNotice && (
        <Notice tone="warn">
          {data.billingNotice}{" "}
          <Link href="/pricing" className="font-semibold underline">
            Cấu hình giá
          </Link>
        </Notice>
      )}
      {ready && !data.billingNotice && data.missingRooms > 0 && (
        <Notice tone="warn">
          {data.missingRooms} phòng chưa đủ số nên chưa lập được hóa đơn.{" "}
          <Link href="/readings" className="font-semibold underline">
            Chốt số
          </Link>
        </Notice>
      )}

      {/* Danh sách */}
      {loadError ? (
        <LoadError message={loadError.message} onRetry={load} />
      ) : !ready ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : data.invoices.length === 0 ? (
        <EmptyState>
          {data.pendingRooms > 0
            ? `${data.pendingRooms} phòng đã đủ số. Bấm "Tạo hóa đơn nháp" để xem trước.`
            : "Chưa có hóa đơn nào trong kỳ này."}
        </EmptyState>
      ) : (
        <InvoiceList invoices={data.invoices} />
      )}

      {/* Xác nhận phát hành */}
      {publishing && ready && (
        <PublishDialog
          count={drafts.length}
          total={drafts.reduce((sum, invoice) => sum + invoice.total, 0)}
          dueDate={data.dueDate}
          hasBankAccount={data.hasBankAccount}
          onClose={() => setPublishing(false)}
          onConfirm={async () => {
            setData(await issueAllInvoices(property.id, month));
            setPublishing(false);
          }}
        />
      )}
    </>
  );
}
