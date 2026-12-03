"use client";

import { useState } from "react";
import { Field, Notice, SubmitButton } from "@/components/ui/form";
import { Button, SidePanel } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { createRoomsBulk } from "@/lib/rooms";

// Giữ ô số trong giới hạn của API.
const clamp = (text: string, max: number) => Math.min(Number(text.replace(/\D/g, "")), max);

/** Form tạo phòng hàng loạt theo tầng. */
export function BulkRoomForm({
  propertyId,
  onDone,
  onCancel,
}: {
  propertyId: string;
  onDone: (message: string) => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [floors, setFloors] = useState(3);
  const [perFloor, setPerFloor] = useState(8);
  const [baseRent, setBaseRent] = useState(0);
  const { loading, error, run } = useSubmit();

  // ---- Xem trước tên phòng ----
  const total = floors * perFloor;
  const preview = Array.from({ length: floors }, (_, f) =>
    Array.from({ length: Math.min(perFloor, 3) }, (_, n) => (f + 1) * 100 + n + 1),
  )
    .flat()
    .slice(0, 9);

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    run(async () => {
      const result = await createRoomsBulk(propertyId, { floors, roomsPerFloor: perFloor, baseRent });
      const skipped = result.skipped > 0 ? ` Bỏ qua ${result.skipped} phòng đã có.` : "";
      await onDone(`Đã tạo ${result.created} phòng.${skipped}`);
    });
  }

  return (
    <SidePanel title="Tạo phòng hàng loạt" scroll>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Các ô nhập */}
        <Field
          label="Số tầng"
          inputMode="numeric"
          value={floors || ""}
          onChange={(e) => setFloors(clamp(e.target.value, 20))}
          hint="Tối đa 20"
        />
        <Field
          label="Phòng mỗi tầng"
          inputMode="numeric"
          value={perFloor || ""}
          onChange={(e) => setPerFloor(clamp(e.target.value, 50))}
          hint="Tối đa 50"
        />
        <MoneyField label="Giá thuê mặc định mỗi phòng" value={baseRent} onChange={setBaseRent} />

        {/* Xem trước */}
        {total > 0 && (
          <p className="text-sm text-muted">
            Sẽ tạo {total} phòng, đặt tên theo tầng: {preview.join(", ")}
            {total > preview.length ? "…" : ""}
          </p>
        )}

        {/* Nút gửi, hủy */}
        {total > 0 && <SubmitButton loading={loading}>Tạo {total} phòng</SubmitButton>}
        <Button onClick={onCancel}>Hủy</Button>
      </form>
    </SidePanel>
  );
}
