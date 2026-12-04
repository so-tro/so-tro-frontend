"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useProperties } from "@/components/properties/PropertyContext";
import { BulkRoomForm } from "@/components/rooms/BulkRoomForm";
import { CheckoutForm } from "@/components/rooms/CheckoutForm";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { RoomForm } from "@/components/rooms/RoomForm";
import { RoomGrid } from "@/components/rooms/RoomGrid";
import { TenancyForm } from "@/components/rooms/TenancyForm";
import { Notice } from "@/components/ui/form";
import { Button, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { toApiError, type ApiError } from "@/lib/api";
import type { Property } from "@/lib/properties";
import { listRooms, type Room } from "@/lib/rooms";

export default function RoomsPage() {
  return (
    <AppShell>
      <Rooms />
    </AppShell>
  );
}

/** Chờ biết nhà đang xem rồi mới hiện phòng của nhà đó. */
function Rooms() {
  const { properties, error, current, reload } = useProperties();

  if (error) return <LoadError message={error.message} onRetry={reload} />;
  if (!properties) return <p className="text-sm text-muted">Đang tải…</p>;
  if (!current)
    return (
      <EmptyState>
        Bạn chưa có nhà trọ nào.{" "}
        <Link href="/properties" className="font-semibold text-primary-ink">
          Thêm nhà trọ
        </Link>{" "}
        trước khi tạo phòng.
      </EmptyState>
    );

  // key: đổi nhà thì bỏ phòng đang chọn và tải lại từ đầu.
  return <RoomBoard key={current.id} property={current} />;
}

/** Khung bên phải đang hiện gì. */
type Mode = "detail" | "bulk" | "add" | "edit" | "tenancy" | "checkout";

/** Sơ đồ phòng của một nhà và khung chi tiết, form bên cạnh. */
function RoomBoard({ property }: { property: Property }) {
  const { reload: reloadProperties } = useProperties();

  // ---- State ----
  /** null: đang tải. */
  const [rooms, setRooms] = useState<Room[] | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("detail");
  const [message, setMessage] = useState<string | null>(null);

  const selected = rooms?.find((room) => room.id === selectedId) ?? null;
  const vacant = rooms?.find((room) => !room.tenancy) ?? null;
  const occupied = rooms?.filter((room) => room.tenancy).length ?? 0;

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      listRooms(property.id).then(
        (list) => {
          setRooms(list);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [property.id],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---- Xử lý sự kiện ----
  function show(next: Mode, roomId = selectedId) {
    setMode(next);
    setSelectedId(roomId);
    setMessage(null);
  }

  // Lưu xong: tải lại phòng và số phòng của nhà, quay về chi tiết.
  async function done(text: string, roomId = selectedId) {
    await Promise.all([load(), reloadProperties()]);
    show("detail", roomId);
    setMessage(text);
  }

  const cancel = () => show("detail");

  // ---- Khung bên phải ----
  function panel() {
    if (mode === "bulk") return <BulkRoomForm propertyId={property.id} onDone={done} onCancel={cancel} />;
    if (mode === "add") return <RoomForm propertyId={property.id} room={null} onDone={done} onCancel={cancel} />;
    if (!selected) return null;

    // key: đổi phòng thì form được tạo lại với dữ liệu của phòng đó.
    if (mode === "edit")
      return (
        <RoomForm key={selected.id} propertyId={property.id} room={selected} onDone={done} onCancel={cancel} />
      );
    if (mode === "tenancy")
      return <TenancyForm key={selected.id} room={selected} onDone={done} onCancel={cancel} />;
    if (mode === "checkout" && selected.tenancy)
      return (
        <CheckoutForm
          key={selected.id}
          room={selected}
          tenancy={selected.tenancy}
          onDone={done}
          onCancel={cancel}
        />
      );

    return (
      <RoomDetail
        key={selected.id}
        room={selected}
        onTenancy={() => show("tenancy")}
        onCheckout={() => show("checkout")}
        onEdit={() => show("edit")}
        onDeleted={() => done(`Đã xóa phòng ${selected.code}.`, null)}
      />
    );
  }

  return (
    <>
      {/* Tiêu đề và nút thêm */}
      <PageHeader
        title="Phòng và khách"
        subtitle={rooms ? `${property.name} · ${occupied} / ${rooms.length} phòng đang thuê` : property.name}
      >
        <Button onClick={() => show("add", null)}>Thêm phòng</Button>
        <Button onClick={() => show("bulk", null)}>Tạo hàng loạt</Button>
        <Button variant="primary" disabled={!vacant} onClick={() => show("tenancy", vacant?.id ?? null)}>
          Thêm khách vào phòng trống
        </Button>
      </PageHeader>
      {message && <Notice tone="success">{message}</Notice>}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        {/* Sơ đồ phòng */}
        <div className="min-w-0 flex-1">
          {loadError ? (
            <LoadError message={loadError.message} onRetry={load} />
          ) : rooms === null ? (
            <p className="text-sm text-muted">Đang tải…</p>
          ) : rooms.length === 0 ? (
            <EmptyState>Nhà này chưa có phòng. Bấm “Tạo hàng loạt” để tạo theo tầng.</EmptyState>
          ) : (
            <RoomGrid rooms={rooms} selectedId={selectedId} onSelect={(room) => show("detail", room.id)} />
          )}
        </div>

        {/* Chi tiết hoặc form */}
        {panel()}
      </div>
    </>
  );
}
