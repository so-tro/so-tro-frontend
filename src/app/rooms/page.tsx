"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { useProperties } from "@/components/properties/PropertyContext";
import { BulkRoomForm } from "@/components/rooms/BulkRoomForm";
import { CheckoutForm } from "@/components/rooms/CheckoutForm";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { RoomForm } from "@/components/rooms/RoomForm";
import { RoomGrid } from "@/components/rooms/RoomGrid";
import { TenancyForm } from "@/components/rooms/TenancyForm";
import { useRooms } from "@/components/rooms/useRooms";
import { Notice } from "@/components/ui/form";
import { Button, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { Segmented } from "@/components/ui/Segmented";
import type { Property } from "@/lib/properties";

export default function RoomsPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="tạo phòng">{(property) => <RoomBoard property={property} />}</CurrentProperty>
    </AppShell>
  );
}

/** Hộp thoại đang mở. null: không mở gì. */
type Dialog = "add" | "bulk" | "edit" | "tenancy" | "checkout" | null;

/** Sơ đồ phòng của một nhà, khung chi tiết bên cạnh và các hộp thoại. */
function RoomBoard({ property }: { property: Property }) {
  const { reload: reloadProperties } = useProperties();
  const { rooms, error, reload } = useRooms(property.id);

  // ---- State ----
  /** null: chưa bấm phòng nào, khung chi tiết hiện phòng đầu tiên. */
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [message, setMessage] = useState<string | null>(null);

  const selected = rooms?.find((room) => room.id === selectedId) ?? rooms?.[0] ?? null;
  const vacant = rooms?.find((room) => !room.tenancy) ?? null;
  const occupied = rooms?.filter((room) => room.tenancy).length ?? 0;

  // ---- Xử lý sự kiện ----
  function open(next: Dialog, roomId = selected?.id ?? null) {
    setDialog(next);
    setSelectedId(roomId);
    setMessage(null);
  }

  const close = () => setDialog(null);

  // Lưu xong: tải lại phòng và số phòng của nhà rồi đóng hộp thoại.
  async function done(text: string, roomId = selected?.id ?? null) {
    await Promise.all([reload(), reloadProperties()]);
    setSelectedId(roomId);
    setDialog(null);
    setMessage(text);
  }

  // ---- Hộp thoại ----
  function renderDialog() {
    if (dialog === "add" || dialog === "bulk") {
      const tabs = (
        <Segmented
          value={dialog}
          onChange={setDialog}
          options={[
            { value: "add", label: "Một phòng" },
            { value: "bulk", label: "Nhiều phòng cùng lúc" },
          ]}
        />
      );
      return dialog === "add" ? (
        <RoomForm propertyId={property.id} room={null} tabs={tabs} onDone={done} onCancel={close} />
      ) : (
        <BulkRoomForm propertyId={property.id} tabs={tabs} onDone={done} onCancel={close} />
      );
    }
    if (!selected) return null;

    if (dialog === "edit")
      return <RoomForm propertyId={property.id} room={selected} onDone={done} onCancel={close} />;
    if (dialog === "tenancy") return <TenancyForm room={selected} onDone={done} onCancel={close} />;
    if (dialog === "checkout" && selected.tenancy)
      return <CheckoutForm room={selected} tenancy={selected.tenancy} onDone={done} onCancel={close} />;
    return null;
  }

  return (
    <>
      {/* Tiêu đề và nút thêm */}
      <PageHeader
        title="Phòng và khách"
        subtitle={rooms ? `${property.name} · ${occupied} / ${rooms.length} phòng đang thuê` : property.name}
      >
        <Button onClick={() => open("add")}>Thêm phòng</Button>
        <Button variant="primary" disabled={!vacant} onClick={() => open("tenancy", vacant?.id ?? null)}>
          Thêm khách vào phòng trống
        </Button>
      </PageHeader>
      {message && <Notice tone="success">{message}</Notice>}

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : rooms === null ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : rooms.length === 0 ? (
        <EmptyState>Nhà này chưa có phòng. Bấm “Thêm phòng” để tạo từng phòng hoặc cả tòa.</EmptyState>
      ) : (
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          {/* Sơ đồ phòng */}
          <div className="min-w-0 flex-1 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <RoomGrid
              rooms={rooms}
              selectedId={selected?.id}
              onSelect={(room) => {
                setSelectedId(room.id);
                setMessage(null);
              }}
            />
          </div>

          {/* Chi tiết phòng */}
          {selected && (
            <RoomDetail
              key={selected.id}
              room={selected}
              scroll={selectedId !== null}
              onTenancy={() => open("tenancy")}
              onCheckout={() => open("checkout")}
              onEdit={() => open("edit")}
            />
          )}
        </div>
      )}

      {renderDialog()}
    </>
  );
}
