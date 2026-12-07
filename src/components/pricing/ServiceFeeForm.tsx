"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { OptionCards } from "@/components/ui/inputs";
import { Button } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import {
  createServiceFee,
  deleteServiceFee,
  feeTypeLabels,
  updateServiceFee,
  type FeeType,
  type ServiceFee,
} from "@/lib/pricing";

// Ví dụ cho từng cách tính.
const feeTypeExamples: Record<FeeType, string> = {
  PerRoom: "Wifi, rác",
  PerPerson: "Vệ sinh chung",
  PerVehicle: "Gửi xe",
};

/** Hộp thoại thêm khoản phí, hoặc sửa khi có `fee`. */
export function ServiceFeeForm({
  propertyId,
  fee,
  onDone,
  onCancel,
}: {
  propertyId: string;
  fee: ServiceFee | null;
  onDone: () => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [name, setName] = useState(fee?.name ?? "");
  const [feeType, setFeeType] = useState<FeeType>(fee?.feeType ?? "PerRoom");
  const [amount, setAmount] = useState(fee?.amount ?? 0);
  const [nameMissing, setNameMissing] = useState(false);
  const { loading, error, run } = useSubmit();

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setNameMissing(!name.trim());
    if (!name.trim()) return;

    const input = { name, feeType, amount };
    run(async () => {
      if (fee) await updateServiceFee(fee.id, input);
      else await createServiceFee(propertyId, input);
      await onDone();
    });
  }

  // ---- Xóa ----
  function remove(target: ServiceFee) {
    if (!window.confirm(`Xóa khoản phí ${target.name}?`)) return;
    run(async () => {
      await deleteServiceFee(target.id);
      await onDone();
    });
  }

  return (
    <Modal title={fee ? "Sửa phí dịch vụ" : "Thêm phí dịch vụ"} onClose={onCancel}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Các ô nhập */}
        <Field
          label="Tên khoản phí"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          placeholder="Wifi"
          error={nameMissing ? "Vui lòng nhập mục này." : undefined}
        />
        <div className="flex flex-col gap-1.5 text-[13px] font-medium text-muted">
          Cách tính
          <OptionCards<FeeType>
            name="Cách tính phí"
            value={feeType}
            onChange={setFeeType}
            options={(Object.keys(feeTypeLabels) as FeeType[]).map((value) => ({
              value,
              label: feeTypeLabels[value],
              description: feeTypeExamples[value],
            }))}
          />
        </div>
        <MoneyField label="Đơn giá mỗi tháng" value={amount} onChange={setAmount} />

        {/* Nút xóa, hủy, lưu */}
        <ModalActions
          loading={loading}
          submitLabel="Lưu phí"
          onCancel={onCancel}
          extra={
            fee && (
              <Button variant="danger" disabled={loading} onClick={() => remove(fee)}>
                Xóa
              </Button>
            )
          }
        />
      </form>
    </Modal>
  );
}
