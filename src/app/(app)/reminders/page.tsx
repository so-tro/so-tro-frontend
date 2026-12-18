"use client";

import { useCallback, useState } from "react";
import { ReminderDialog } from "@/components/reminders/ReminderDialog";
import { ReminderList } from "@/components/reminders/ReminderList";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { EmptyState, LoadError, PageHeader, StatCard } from "@/components/ui/layout";
import { Segmented } from "@/components/ui/Segmented";
import { ListSkeleton, LoadingRegion, StatCardsSkeleton } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { formatMoney } from "@/lib/format";
import type { Property } from "@/lib/properties";
import { listReminders, type Reminder } from "@/lib/reminders";

type Filter = "all" | "overdue" | "upcoming";

export default function RemindersPage() {
  return (
    <CurrentProperty emptyHint="nhắc nợ">
      {(property) => <PropertyReminders key={property.id} property={property} />}
    </CurrentProperty>
  );
}

/** Nhắc nợ của một nhà. */
function PropertyReminders({ property }: { property: Property }) {
  // ---- State ----
  const [filter, setFilter] = useState<Filter>("all");
  /** Phòng đang mở hộp thoại soạn tin. */
  const [reminding, setReminding] = useState<Reminder | null>(null);

  // ---- Tải dữ liệu ----
  const fetchReminders = useCallback(() => listReminders(property.id), [property.id]);
  const { data, error, reload } = useLoad(fetchReminders);

  const overdue = data?.reminders.filter((item) => item.daysOverdue > 0) ?? [];
  const shown = (data?.reminders ?? []).filter(
    (item) => filter === "all" || (filter === "overdue" ? item.daysOverdue > 0 : item.daysOverdue <= 0),
  );

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Nhắc nợ" subtitle={`${property.name} · soạn sẵn tin, bạn bấm gửi bằng Zalo hoặc SMS`} />

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <LoadingRegion>
          <StatCardsSkeleton className="grid-cols-3" />
          <ListSkeleton />
        </LoadingRegion>
      ) : data.reminders.length === 0 ? (
        <EmptyState>Không phòng nào còn nợ, không cần nhắc.</EmptyState>
      ) : (
        <>
          {/* Số tổng */}
          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Tổng còn nợ" value={formatMoney(data.total)} />
            <StatCard label="Phòng còn nợ" value={data.reminders.length} />
            <StatCard label="Quá hạn" value={overdue.length} />
          </div>

          {/* Lọc */}
          <Segmented
            value={filter}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "overdue", label: "Quá hạn" },
              { value: "upcoming", label: "Chưa quá hạn" },
            ]}
            onChange={setFilter}
          />

          {/* Danh sách */}
          {shown.length === 0 ? (
            <EmptyState>Không có phòng nào ở mục này.</EmptyState>
          ) : (
            <ReminderList reminders={shown} onRemind={setReminding} />
          )}
        </>
      )}

      {/* Hộp thoại soạn tin */}
      {reminding && (
        <ReminderDialog
          key={reminding.invoiceId}
          reminder={reminding}
          propertyName={property.name}
          onDone={reload}
          onClose={() => setReminding(null)}
        />
      )}
    </>
  );
}
