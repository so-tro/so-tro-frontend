"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { AdjustmentForm } from "@/components/invoices/AdjustmentForm";
import { InvoiceActions } from "@/components/invoices/InvoiceActions";
import { InvoiceLines } from "@/components/invoices/InvoiceLines";
import { PaymentQr } from "@/components/invoices/PaymentQr";
import { StatusBadge } from "@/components/invoices/StatusBadge";
import { VoidForm } from "@/components/invoices/VoidForm";
import { AppShell } from "@/components/layout/AppShell";
import { Notice } from "@/components/ui/form";
import { Card, InfoRow, LoadError, PageHeader } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { useSubmit } from "@/components/ui/useSubmit";
import { toApiError, type ApiError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import {
  addAdjustment,
  deleteInvoice,
  getInvoice,
  issueInvoice,
  removeAdjustment,
  voidInvoice,
  type Invoice,
} from "@/lib/invoices";

export default function InvoiceDetailPage() {
  return (
    <AppShell>
      {/* useParams cần Suspense */}
      <Suspense>
        <InvoiceDetail />
      </Suspense>
    </AppShell>
  );
}

/** Một hóa đơn và các thao tác trên nó. */
function InvoiceDetail() {
  // ---- State ----
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  const [dialog, setDialog] = useState<"adjust" | "void" | null>(null);
  const { loading, error, run } = useSubmit();

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      getInvoice(id).then(
        (result) => {
          setInvoice(result);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [id],
  );

  useEffect(() => {
    load();
  }, [load]);

  if (loadError) return <LoadError message={loadError.message} onRetry={load} />;
  if (!invoice) return <p className="text-sm text-muted">Đang tải…</p>;

  const month = invoice.period.slice(0, 7);
  const draft = invoice.status === "Draft";

  // ---- Xử lý sự kiện ----
  const apply = (action: () => Promise<Invoice>) => run(async () => setInvoice(await action()));

  const remove = () => {
    if (!window.confirm("Xóa bản nháp này?")) return;
    run(async () => {
      await deleteInvoice(id);
      router.replace(`/invoices?month=${month}`);
    });
  };

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader
        title={invoice.code ? `Hóa đơn ${invoice.code}` : "Hóa đơn nháp"}
        subtitle={`Kỳ ${formatMonth(month)} · Phòng ${invoice.roomCode} · ${invoice.tenantName}`}
      >
        <Link href={`/invoices?month=${month}`} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold">
          ‹ Danh sách
        </Link>
      </PageHeader>

      {/* Thông báo */}
      {error && <Notice tone="error">{error.message}</Notice>}
      {invoice.outdated && (
        <Notice tone="warn">Số liệu đã thay đổi từ lúc tạo nháp. Về danh sách và bấm &quot;Cập nhật nháp&quot;.</Notice>
      )}
      {invoice.status === "Void" && <Notice tone="warn">Hóa đơn đã hủy. Lý do: {invoice.voidReason}</Notice>}

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
        {/* Các khoản */}
        <Card title="Chi tiết">
          <InvoiceLines
            lines={invoice.lines}
            total={invoice.total}
            onRemove={draft ? (line) => apply(() => removeAdjustment(id, line.id)) : undefined}
          />
        </Card>

        <div className="flex flex-col gap-5">
          {/* Trạng thái */}
          <Card title="Trạng thái">
            <div>
              <StatusBadge status={invoice.status} overdue={invoice.overdue} />
            </div>
            {invoice.dueDate && (
              <dl>
                <InfoRow label="Hạn thanh toán" value={formatDate(invoice.dueDate)} />
              </dl>
            )}
          </Card>

          <InvoiceActions
            invoice={invoice}
            busy={loading}
            onIssue={() => {
              if (window.confirm("Phát hành rồi thì hóa đơn bị khóa. Tiếp tục?")) apply(() => issueInvoice(id));
            }}
            onAdd={() => setDialog("adjust")}
            onDelete={remove}
            onVoid={() => setDialog("void")}
          />

          {/* Mã QR */}
          {invoice.payment && (
            <Card title="Mã chuyển khoản">
              <PaymentQr payment={invoice.payment} />
            </Card>
          )}
        </div>
      </div>

      {/* Hộp thoại */}
      {dialog === "adjust" && (
        <AdjustmentForm
          onClose={() => setDialog(null)}
          onSubmit={async (name, amount) => {
            setInvoice(await addAdjustment(id, name, amount));
            setDialog(null);
          }}
        />
      )}
      {dialog === "void" && (
        <VoidForm
          onClose={() => setDialog(null)}
          onSubmit={async (reason) => {
            setInvoice(await voidInvoice(id, reason));
            setDialog(null);
          }}
        />
      )}
    </>
  );
}
