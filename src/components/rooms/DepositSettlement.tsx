"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { Button, Card, InfoRow } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatMoney } from "@/lib/format";
import type { CheckoutResult } from "@/lib/rooms";

/** Chia tiền cọc (trừ nợ, hoàn lại, giữ lại) và xác nhận trả phòng. */
export function DepositSettlement({
  preview,
  onConfirm,
}: {
  preview: CheckoutResult;
  onConfirm: (deposit: { depositDeducted: number; depositRefund: number; note: string }) => Promise<void>;
}) {
  // ---- State ----
  // Mặc định: cọc trừ hết vào nợ, còn thừa thì hoàn.
  const suggested = Math.min(preview.deposit, preview.owing);
  const [deducted, setDeducted] = useState(suggested);
  const [refund, setRefund] = useState(preview.deposit - suggested);
  const [note, setNote] = useState("");
  const { loading, error, run } = useSubmit();

  const kept = preview.deposit - deducted - refund;
  const left = preview.owing - deducted;
  const invalid = kept < 0 || left < 0;

  return (
    <Card title="Tiền cọc và tổng kết">
      {error && <Notice tone="error">{error.message}</Notice>}

      {/* Chia cọc */}
      <MoneyField
        label="Trừ cọc vào nợ"
        value={deducted}
        onChange={(value) => {
          setDeducted(value);
          setRefund(Math.max(0, preview.deposit - value));
        }}
        hint={left < 0 ? "Lớn hơn số khách còn nợ" : undefined}
      />
      <MoneyField
        label="Hoàn lại cho khách"
        value={refund}
        onChange={setRefund}
        hint={kept < 0 ? "Vượt quá tiền cọc" : `Giữ lại ${formatMoney(kept)}`}
      />
      <Field label="Ghi chú (lý do giữ cọc)" maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />

      {/* Tổng kết */}
      <dl>
        <InfoRow label="Khách còn nợ" value={formatMoney(preview.owing)} />
        <InfoRow label="Tiền cọc" value={formatMoney(preview.deposit)} />
        <InfoRow label="Khách phải trả thêm" value={<span className="text-lg">{formatMoney(Math.max(0, left))}</span>} />
        <InfoRow label="Bạn hoàn cho khách" value={formatMoney(refund)} />
      </dl>
      <p className="text-[13px] text-muted">
        Sau khi xác nhận: đợt thuê kết thúc, phòng chuyển sang trống, hóa đơn cuối được phát hành. Tiền cọc hoàn lại bạn
        tự đưa cho khách.
      </p>
      <Button
        variant="danger"
        disabled={loading || invalid}
        onClick={() => run(() => onConfirm({ depositDeducted: deducted, depositRefund: refund, note }))}
      >
        Xác nhận trả phòng
      </Button>
    </Card>
  );
}
