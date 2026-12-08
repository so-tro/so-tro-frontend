"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { MoneyField } from "@/components/ui/MoneyField";
import { Segmented } from "@/components/ui/Segmented";
import { useSubmit } from "@/components/ui/useSubmit";

/** Hộp thoại thêm khoản phát sinh hoặc giảm trừ vào hóa đơn nháp. */
export function AdjustmentForm({
  onSubmit,
  onClose,
}: {
  onSubmit: (name: string, amount: number) => Promise<void>;
  onClose: () => void;
}) {
  // ---- State ----
  const [direction, setDirection] = useState<"add" | "subtract">("add");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(0);
  const { loading, error, run } = useSubmit();

  // ---- Xử lý sự kiện ----
  function submit(e: React.FormEvent) {
    e.preventDefault();
    run(() => onSubmit(name, direction === "add" ? amount : -amount));
  }

  return (
    <Modal title="Thêm khoản" onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}
      <Segmented
        value={direction}
        options={[
          { value: "add", label: "Thu thêm" },
          { value: "subtract", label: "Giảm trừ" },
        ]}
        onChange={setDirection}
      />
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        <Field label="Tên khoản" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
        <MoneyField label="Số tiền" value={amount} onChange={setAmount} />
        <ModalActions loading={loading} submitLabel="Thêm" onCancel={onClose} />
      </form>
    </Modal>
  );
}
