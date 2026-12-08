"use client";

import { useState } from "react";
import { Button, Card } from "@/components/ui/layout";
import type { Invoice } from "@/lib/invoices";

/** Thao tác theo trạng thái: nháp thì sửa và phát hành, đã phát hành thì thu tiền, gửi link hoặc hủy. */
export function InvoiceActions({
  invoice,
  busy,
  onPay,
  onIssue,
  onAdd,
  onDelete,
  onVoid,
}: {
  invoice: Invoice;
  busy: boolean;
  onPay: () => void;
  onIssue: () => void;
  onAdd: () => void;
  onDelete: () => void;
  onVoid: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const path = `/i/${invoice.publicToken}`;

  /** Chép link đầy đủ để dán vào Zalo. */
  async function copy() {
    await navigator.clipboard.writeText(window.location.origin + path);
    setCopied(true);
  }

  if (invoice.status === "Void") return null;

  return (
    <Card title="Thao tác">
      {invoice.status === "Draft" ? (
        <>
          <Button variant="primary" disabled={busy || invoice.outdated} onClick={onIssue}>
            Phát hành hóa đơn
          </Button>
          <Button variant="soft" disabled={busy} onClick={onAdd}>
            Thêm khoản
          </Button>
          <Button variant="danger" disabled={busy} onClick={onDelete}>
            Xóa bản nháp
          </Button>
        </>
      ) : (
        <>
          {/* Đã chuyển nợ sang kỳ sau thì thu ở hóa đơn đó */}
          {!invoice.carriedToInvoiceId && (
            <Button variant="primary" onClick={onPay}>
              Thu tiền
            </Button>
          )}
          <Button variant="soft" onClick={copy}>
            {copied ? "Đã chép link" : "Chép link gửi khách"}
          </Button>
          <a href={path} target="_blank" className="rounded-xl bg-primary-soft px-4 py-2.5 text-center text-sm font-semibold text-primary-ink">
            Xem như khách · In
          </a>
          {/* Có tiền hoặc đã chuyển nợ thì phải gỡ trước mới hủy được */}
          {!invoice.carriedToInvoiceId && invoice.paidAmount === 0 && (
            <Button variant="danger" onClick={onVoid}>
              Hủy hóa đơn
            </Button>
          )}
        </>
      )}
    </Card>
  );
}
