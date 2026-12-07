"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { Button } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { MoneyField } from "@/components/ui/MoneyField";
import { useSubmit } from "@/components/ui/useSubmit";
import { createRoom, deleteRoom, updateRoom, type Room } from "@/lib/rooms";

/** Hộp thoại thêm một phòng, hoặc sửa khi có `room`. */
export function RoomForm({
  propertyId,
  room,
  tabs,
  onDone,
  onCancel,
}: {
  propertyId: string;
  room: Room | null;
  /** Nút chuyển giữa thêm một phòng và thêm nhiều phòng. */
  tabs?: React.ReactNode;
  onDone: (message: string, roomId?: string | null) => Promise<void>;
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

  // ---- Xóa phòng ----
  function remove(target: Room) {
    if (!window.confirm(`Xóa phòng ${target.code}?`)) return;
    run(async () => {
      await deleteRoom(target.id);
      await onDone(`Đã xóa phòng ${target.code}.`, null);
    });
  }

  return (
    <Modal title={room ? `Sửa phòng ${room.code}` : "Thêm phòng"} onClose={onCancel}>
      {tabs}
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Các ô nhập */}
        <div className="grid gap-3 sm:grid-cols-2">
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
        </div>
        <MoneyField label="Giá thuê mỗi tháng" value={baseRent} onChange={setBaseRent} />

        {/* Nút. Chỉ xóa được phòng trống. */}
        <ModalActions
          loading={loading}
          submitLabel="Lưu phòng"
          onCancel={onCancel}
          extra={
            room &&
            !room.tenancy && (
              <Button variant="danger" disabled={loading} onClick={() => remove(room)}>
                Xóa phòng
              </Button>
            )
          }
        />
      </form>
    </Modal>
  );
}
