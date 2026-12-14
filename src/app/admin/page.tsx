"use client";

import { AuditList } from "@/components/admin/AuditList";
import { NewOwnersChart } from "@/components/admin/NewOwnersChart";
import { OwnerList } from "@/components/admin/OwnerList";
import { Card, LoadError, PageHeader, StatCard } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { CardSkeleton, LoadingRegion, StatCardsSkeleton } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { getOverview } from "@/lib/admin";
import { formatMoney, formatNumber } from "@/lib/format";

export default function AdminOverviewPage() {
  const { data, error, reload } = useLoad(getOverview);
  const month = data ? formatMonth(data.period.slice(0, 7)) : "";

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Tổng quan hệ thống" subtitle={month ? `Số liệu kỳ ${month}` : "Số liệu toàn hệ thống"} />

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <LoadingRegion>
          <StatCardsSkeleton count={4} className="grid-cols-2 lg:grid-cols-4" />
          <CardSkeleton rows={4} />
        </LoadingRegion>
      ) : (
        <>
          {/* Số tổng */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Chủ trọ"
              value={formatNumber(data.owners.total)}
              note={`${data.owners.active} đang dùng · ${data.owners.pending} chờ xác thực · ${data.owners.locked} bị khóa`}
            />
            <StatCard label="Nhà trọ / Phòng" value={`${formatNumber(data.properties)} / ${formatNumber(data.rooms)}`} />
            <StatCard
              label="Hóa đơn kỳ này"
              value={formatNumber(data.billing.invoices)}
              note={`${data.billing.paidInvoices} đã thu đủ`}
            />
            <StatCard
              label="Tiền thu trong tháng"
              value={formatMoney(data.billing.collected)}
              note="Theo chủ trọ ghi nhận"
            />
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {/* Đăng ký mới theo tháng */}
            <Card title="Chủ trọ mới theo tháng">
              <NewOwnersChart months={data.newOwners} />
            </Card>

            {/* Thao tác gần đây của quản trị */}
            <Card title="Thao tác gần đây">
              {data.recentActions.length ? (
                <AuditList logs={data.recentActions} />
              ) : (
                <p className="text-sm text-muted">Chưa có thao tác nào.</p>
              )}
            </Card>
          </div>

          {/* Chủ trọ vừa đăng ký */}
          {data.recentOwners.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-[17px] font-bold">Chủ trọ đăng ký gần đây</h2>
              <OwnerList owners={data.recentOwners} />
            </section>
          )}
        </>
      )}
    </>
  );
}
