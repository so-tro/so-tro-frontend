"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DebtList } from "@/components/invoices/DebtList";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { MonthSummary } from "@/components/reports/MonthSummary";
import { MonthTasks } from "@/components/reports/MonthTasks";
import { ReportSkeleton } from "@/components/reports/ReportSkeleton";
import { useReport } from "@/components/reports/useReport";
import { RoomGrid } from "@/components/rooms/RoomGrid";
import { RoomGridSkeleton } from "@/components/rooms/RoomSkeleton";
import { useRooms } from "@/components/rooms/useRooms";
import { Card, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { MonthPicker, thisMonth } from "@/components/ui/MonthPicker";
import { listInvoices, type InvoiceList } from "@/lib/invoices";
import type { Property } from "@/lib/properties";

export default function HomePage() {
  return (
    <CurrentProperty emptyHint="xem tổng quan">
      {(property) => <Overview key={property.id} property={property} />}
    </CurrentProperty>
  );
}

/** Tiền thu, việc cần làm, phòng còn nợ và sơ đồ phòng của một nhà. */
function Overview({ property }: { property: Property }) {
  const router = useRouter();

  // ---- State và dữ liệu ----
  const [month, setMonth] = useState(thisMonth());
  const { data, error, reload } = useReport(property.id, month);
  const { rooms, error: roomsError } = useRooms(property.id);
  const [invoices, setInvoices] = useState<InvoiceList | null>(null);

  useEffect(() => {
    // Lỗi thì bỏ qua khung việc cần làm; lỗi chính đã hiện từ báo cáo.
    listInvoices(property.id, month).then(setInvoices, () => setInvoices(null));
  }, [property.id, month]);

  const current = data?.report.months.at(-1);
  const owingRooms = new Set(data?.debts.debts.map((debt) => debt.roomCode));
  const tenants = rooms?.filter((room) => room.tenancy).length ?? 0;

  return (
    <>
      {/* Tiêu đề và chọn kỳ */}
      <PageHeader
        title="Tổng quan"
        subtitle={rooms ? `${property.name} · ${tenants} / ${rooms.length} phòng đang thuê` : property.name}
      >
        <MonthPicker value={month} onChange={setMonth} />
      </PageHeader>

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data || !current ? (
        <ReportSkeleton />
      ) : (
        <>
          <MonthSummary month={current} />

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {/* Phòng còn nợ, nợ lớn trước */}
            <Card title="Phòng còn nợ">
              {data.debts.debts.length === 0 ? (
                <p className="text-sm text-muted">Không phòng nào còn nợ.</p>
              ) : (
                <>
                  <DebtList debts={data.debts.debts.slice(0, 5)} />
                  <Link href="/debts" className="text-sm font-semibold text-primary-ink">
                    Xem tất cả công nợ
                  </Link>
                </>
              )}
            </Card>

            {invoices?.period === `${month}-01` && <MonthTasks month={month} data={invoices} />}
          </div>
        </>
      )}

      {/* Sơ đồ phòng; lỗi tải phòng thì bỏ khung này, lỗi chính đã hiện từ báo cáo */}
      {!rooms && !roomsError && (
        <Card title="Sơ đồ phòng">
          <RoomGridSkeleton />
        </Card>
      )}
      {rooms &&
        (rooms.length === 0 ? (
          <EmptyState>Nhà này chưa có phòng. Vào “Phòng và khách” để tạo.</EmptyState>
        ) : (
          <Card title="Sơ đồ phòng">
            <RoomGrid rooms={rooms} owing={owingRooms} onSelect={() => router.push("/rooms")} />
          </Card>
        ))}
    </>
  );
}
