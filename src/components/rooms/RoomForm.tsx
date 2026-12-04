"use client";

import { useState } from "react";
import { Field, Notice, SubmitButton } from "@/components/ui/form";
import { Button, SidePanel } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { createRoom, updateRoom, type Room } from "@/lib/rooms";

/** Form thêm một phòng, hoặc sửa khi có `room`. */
export function RoomForm({
  propertyId,
  room,
  onDone,
  onCancel,
}: {
  propertyId: string;
  room: Room | null;
  onDone: (message: string, roomId: string) => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [code, setCode] = useState(room?.code ?? "");
  const [floor, setFloor] = useState(String(room?.floor ?? 1));
  const [baseRent, setBaseRent] = useState(room?.baseRent ?? 0);
  const [codeMissing, setCodeMissing] = useState(false);
  const { loading, error, run } = useSubmit();

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setCodeMissing(!code.trim());
    if (!code.trim()) return;

    const input = { code: code.trim(), floor: Number(floor), baseRent };
    run(async () => {
      const saved = room ? await updateRoom(room.id, input) : await createRoom(propertyId, input);
      await onDone(`Đã lưu phòng ${saved.code}.`, saved.id);
    });
  }

  return (
    <SidePanel title={room ? `Sửa phòng ${room.code}` : "Thêm phòng"} scroll>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Các ô nhập */}
        <Field
          label="Số hoặc tên phòng"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={20}
          error={codeMissing ? "Vui lòng nhập mục này." : undefined}
        />
        <Field
          label="Tầng"
          inputMode="numeric"
          value={floor}
          onChange={(e) => setFloor(e.target.value.replace(/\D/g, "").slice(0, 2))}
          hint="Từ 0 đến 50"
        />
        <MoneyField label="Giá thuê mỗi tháng" value={baseRent} onChange={setBaseRent} />

        {/* Nút gửi, hủy */}
        <SubmitButton loading={loading}>{room ? "Lưu thay đổi" : "Thêm phòng"}</SubmitButton>
        <Button onClick={onCancel}>Hủy</Button>
      </form>
    </SidePanel>
  );
}
