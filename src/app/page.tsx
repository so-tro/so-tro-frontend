"use client";

import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { RoomGrid } from "@/components/rooms/RoomGrid";
import { useRooms } from "@/components/rooms/useRooms";
import { Card, EmptyState, LoadError, PageHeader, StatCard } from "@/components/ui/layout";
import { formatMoney } from "@/lib/format";
import type { Property } from "@/lib/properties";

export default function HomePage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="xem tổng quan">{(property) => <Overview property={property} />}</CurrentProperty>
    </AppShell>
  );
}

/** Số liệu phòng và sơ đồ phòng của một nhà. Số tiền thu, nợ sẽ thêm khi có hóa đơn. */
function Overview({ property }: { property: Property }) {
  const router = useRouter();
  const { rooms, error, reload } = useRooms(property.id);

  // ---- Số liệu ----
  const tenancies = rooms?.flatMap((room) => room.tenancy ?? []) ?? [];
  const rent = tenancies.reduce((sum, tenancy) => sum + tenancy.rentAmount, 0);
  const people = tenancies.reduce((sum, tenancy) => sum + tenancy.occupants, 0);

  return (
    <>
      <PageHeader title="Tổng quan" subtitle={property.name} />

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : rooms === null ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : (
        <>
          {/* Các ô số liệu */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            <StatCard label="Phòng đang thuê" value={`${tenancies.length} / ${rooms.length}`} />
            <StatCard label="Phòng trống" value={rooms.length - tenancies.length} />
            <StatCard label="Số người đang ở" value={people} />
            <StatCard label="Tiền phòng mỗi tháng" value={formatMoney(rent)} note="Chưa gồm điện, nước, dịch vụ" />
          </div>

          {/* Sơ đồ phòng */}
          {rooms.length === 0 ? (
            <EmptyState>Nhà này chưa có phòng. Vào “Phòng và khách” để tạo.</EmptyState>
          ) : (
            <Card title="Sơ đồ phòng">
              <RoomGrid rooms={rooms} onSelect={() => router.push("/rooms")} />
            </Card>
          )}
        </>
      )}
    </>
  );
}
