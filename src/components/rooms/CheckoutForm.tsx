"use client";

import { useState } from "react";
import { Field, Notice, SubmitButton } from "@/components/ui/form";
import { Button, SidePanel } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatMoney, today } from "@/lib/format";
import { checkout, type Room, type Tenancy } from "@/lib/rooms";

/** Form trả phòng và tất toán tiền cọc. */
export function CheckoutForm({
  room,
  tenancy,
  onDone,
  onCancel,
}: {
  room: Room;
  tenancy: Tenancy;
  onDone: (message: string) => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [endDate, setEndDate] = useState(today());
  const [depositRefund, setDepositRefund] = useState(tenancy.depositAmount);
  const [note, setNote] = useState("");
  const { loading, error, run } = useSubmit();

  const kept = tenancy.depositAmount - depositRefund;

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    run(async () => {
      await checkout(tenancy.tenantId, { endDate, depositRefund, note });
      await onDone(`Phòng ${room.code} đã trả.`);
    });
  }

  return (
    <SidePanel title={`Trả phòng ${room.code}`} scroll>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}
        <p className="text-sm text-muted">
          {tenancy.fullName}, đã cọc {formatMoney(tenancy.depositAmount)}.
        </p>

        {/* Tất toán */}
        <Field label="Ngày trả phòng" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        <MoneyField
          label="Tiền cọc trả lại"
          value={depositRefund}
          onChange={setDepositRefund}
          hint={kept >= 0 ? `Giữ lại ${formatMoney(kept)}` : "Lớn hơn tiền cọc"}
        />
        <Field label="Ghi chú" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} />

        {/* Nút gửi, hủy */}
        <SubmitButton loading={loading}>Xác nhận trả phòng</SubmitButton>
        <Button onClick={onCancel}>Hủy</Button>
      </form>
    </SidePanel>
  );
}
