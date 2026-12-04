"use client";

import { useState } from "react";
import { Field, Notice, SubmitButton } from "@/components/ui/form";
import { Button, SidePanel } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { today } from "@/lib/format";
import { moveIn, updateTenancy, type Room, type TenancyInput } from "@/lib/rooms";

/** Form khách nhận phòng, hoặc sửa thông tin khách đang thuê. */
export function TenancyForm({
  room,
  onDone,
  onCancel,
}: {
  room: Room;
  onDone: (message: string) => Promise<void>;
  onCancel: () => void;
}) {
  const { tenancy } = room;

  // ---- State ----
  // Khách mới lấy sẵn giá niêm yết của phòng.
  const [form, setForm] = useState<TenancyInput>({
    fullName: tenancy?.fullName ?? "",
    phone: tenancy?.phone ?? "",
    occupants: tenancy?.occupants ?? 1,
    startDate: tenancy?.startDate ?? today(),
    rentAmount: tenancy?.rentAmount ?? room.baseRent,
    depositAmount: tenancy?.depositAmount ?? room.baseRent,
  });
  const [errors, setErrors] = useState<{ fullName?: string; startDate?: string }>({});
  const { loading, error, run } = useSubmit();

  const set = <K extends keyof TenancyInput>(key: K, value: TenancyInput[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const missing = {
      fullName: form.fullName.trim() ? undefined : "Vui lòng nhập mục này.",
      startDate: form.startDate ? undefined : "Vui lòng chọn ngày.",
    };
    setErrors(missing);
    if (missing.fullName || missing.startDate) return;

    run(async () => {
      if (tenancy) await updateTenancy(tenancy.tenantId, form);
      else await moveIn(room.id, form);
      await onDone(`Đã lưu khách của phòng ${room.code}.`);
    });
  }

  return (
    <SidePanel title={`${tenancy ? "Sửa khách" : "Thêm khách"}: phòng ${room.code}`} scroll>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Thông tin khách */}
        <Field
          label="Họ và tên"
          value={form.fullName}
          onChange={(e) => set("fullName", e.target.value)}
          maxLength={100}
          error={errors.fullName}
        />
        <Field
          label="Số điện thoại / Zalo"
          inputMode="tel"
          value={form.phone}
          onChange={(e) => set("phone", e.target.value.replace(/[^0-9+ .]/g, ""))}
          maxLength={20}
        />
        <Field
          label="Số người ở"
          inputMode="numeric"
          value={form.occupants || ""}
          onChange={(e) => set("occupants", Math.min(Number(e.target.value.replace(/\D/g, "")), 50))}
        />

        {/* Đợt thuê */}
        <Field
          label="Ngày vào"
          type="date"
          value={form.startDate}
          onChange={(e) => set("startDate", e.target.value)}
          error={errors.startDate}
        />
        <MoneyField label="Giá thuê mỗi tháng" value={form.rentAmount} onChange={(v) => set("rentAmount", v)} />
        <MoneyField label="Tiền cọc" value={form.depositAmount} onChange={(v) => set("depositAmount", v)} />

        {/* Nút gửi, hủy */}
        <SubmitButton loading={loading}>{tenancy ? "Lưu thay đổi" : "Nhận phòng"}</SubmitButton>
        <Button onClick={onCancel}>Hủy</Button>
      </form>
    </SidePanel>
  );
}
