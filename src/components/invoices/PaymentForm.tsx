"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { InfoRow } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { MoneyField } from "@/components/ui/MoneyField";
import { Segmented } from "@/components/ui/Segmented";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatMoney, today } from "@/lib/format";
import { paymentMethodLabels, type PaymentInput, type PaymentMethod } from "@/lib/invoices";

/** Hộp thoại ghi nhận một lần thu, điền sẵn số còn lại. */
export function PaymentForm({
  remaining,
  onSubmit,
  onClose,
}: {
  remaining: number;
  onSubmit: (input: PaymentInput) => Promise<void>;
  onClose: () => void;
}) {
  // ---- State ----
  const [amount, setAmount] = useState(Math.max(0, remaining));
  const [method, setMethod] = useState<PaymentMethod>("Cash");
  const [paidOn, setPaidOn] = useState(today());
  const [note, setNote] = useState("");
  const { loading, error, run } = useSubmit();
  const left = remaining - amount;

  // ---- Xử lý sự kiện ----
  function submit(e: React.FormEvent) {
    e.preventDefault();
    run(() => onSubmit({ amount, method, paidOn, note: note || null }));
  }

  return (
    <Modal title="Ghi nhận thanh toán" onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}
      <dl>
        <InfoRow label="Còn phải trả" value={formatMoney(Math.max(0, remaining))} />
      </dl>

      <Segmented
        value={method}
        options={(["Cash", "BankTransfer"] as const).map((value) => ({ value, label: paymentMethodLabels[value] }))}
        onChange={setMethod}
      />
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        <MoneyField label="Số tiền thu lần này" value={amount} onChange={setAmount} />
        <Field
          label="Ngày thu"
          type="date"
          required
          max={today()}
          value={paidOn}
          onChange={(e) => setPaidOn(e.target.value)}
        />
        <Field label="Ghi chú" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />

        {/* Kết quả sau khi ghi */}
        <p className="text-[13px] text-muted">
          {left > 0
            ? `Sau lần này còn nợ ${formatMoney(left)}.`
            : left < 0
              ? `Khách trả dư ${formatMoney(-left)}, sẽ trừ vào hóa đơn kỳ sau.`
              : "Sau lần này là trả đủ."}
        </p>
        <ModalActions loading={loading} submitLabel="Ghi nhận" onCancel={onClose} />
      </form>
    </Modal>
  );
}
