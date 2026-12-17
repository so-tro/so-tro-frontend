"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { InfoRow } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { formatMonth } from "@/components/ui/MonthPicker";
import { useSubmit } from "@/components/ui/useSubmit";
import type { BankTransaction } from "@/lib/bankFeed";
import { formatMoney } from "@/lib/format";

/** Hộp thoại gán giao dịch cho hóa đơn: chọn trong gợi ý hoặc nhập mã. */
export function AssignDialog({
  transaction,
  onSubmit,
  onClose,
}: {
  transaction: BankTransaction;
  onSubmit: (invoiceId?: string, invoiceCode?: string) => Promise<void>;
  onClose: () => void;
}) {
  // ---- State ----
  const [invoiceId, setInvoiceId] = useState<string | undefined>(transaction.suggestions[0]?.id);
  const [code, setCode] = useState("");
  const { loading, error, run } = useSubmit();

  // ---- Xử lý sự kiện ----
  function submit(e: React.FormEvent) {
    e.preventDefault();
    run(() => (code.trim() ? onSubmit(undefined, code.trim()) : onSubmit(invoiceId)));
  }

  return (
    <Modal title="Gán giao dịch cho hóa đơn" onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}

      {/* Giao dịch đang gán */}
      <dl>
        <InfoRow label="Số tiền" value={formatMoney(transaction.amount)} />
        <InfoRow label="Nội dung" value={transaction.content || "(trống)"} />
      </dl>

      <form onSubmit={submit} className="flex flex-col gap-3.5">
        {/* Gợi ý: hóa đơn còn nợ đúng số tiền này */}
        {transaction.suggestions.length > 0 && (
          <fieldset className="flex flex-col gap-2">
            <legend className="text-[13px] font-semibold text-muted">Hóa đơn còn nợ đúng số tiền này</legend>
            {transaction.suggestions.map((invoice) => (
              <label key={invoice.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="radio"
                  name="invoice"
                  checked={!code.trim() && invoiceId === invoice.id}
                  onChange={() => {
                    setInvoiceId(invoice.id);
                    setCode("");
                  }}
                />
                <span>
                  Phòng {invoice.roomCode} · {invoice.tenantName} · {formatMonth(invoice.period)}
                  <span className="text-muted"> · {invoice.code}</span>
                </span>
              </label>
            ))}
          </fieldset>
        )}

        {/* Nhập mã */}
        <Field
          label="Hoặc nhập mã hóa đơn"
          maxLength={25}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          hint="Mã nằm trên hóa đơn, dạng NT1226P101K7QM."
        />
        <ModalActions loading={loading} submitLabel="Gán và ghi thu" onCancel={onClose} />
      </form>
    </Modal>
  );
}
