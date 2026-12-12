"use client";

import { useCallback, useEffect, useState } from "react";
import { DebtList } from "@/components/invoices/DebtList";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { EmptyState, LoadError, PageHeader, StatCard } from "@/components/ui/layout";
import { ListSkeleton, LoadingRegion, StatCardsSkeleton } from "@/components/ui/Skeleton";
import { toApiError, type ApiError } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { listDebts, type DebtList as Data } from "@/lib/invoices";
import type { Property } from "@/lib/properties";

export default function DebtsPage() {
  return (
    <CurrentProperty emptyHint="xem công nợ">
      {(property) => <PropertyDebts key={property.id} property={property} />}
    </CurrentProperty>
  );
}

/** Công nợ của một nhà. */
function PropertyDebts({ property }: { property: Property }) {
  // ---- State ----
  /** null: đang tải. */
  const [data, setData] = useState<Data | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      listDebts(property.id).then(
        (result) => {
          setData(result);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [property.id],
  );

  useEffect(() => {
    load();
  }, [load]);

  const overdue = data?.debts.filter((debt) => debt.daysOverdue > 0) ?? [];

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Công nợ" subtitle={property.name} />

      {loadError ? (
        <LoadError message={loadError.message} onRetry={load} />
      ) : !data ? (
        <LoadingRegion>
          <StatCardsSkeleton className="grid-cols-3" />
          <ListSkeleton />
        </LoadingRegion>
      ) : data.debts.length === 0 ? (
        <EmptyState>Không phòng nào còn nợ.</EmptyState>
      ) : (
        <>
          {/* Số tổng */}
          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Tổng còn nợ" value={formatMoney(data.total)} />
            <StatCard label="Phòng còn nợ" value={data.debts.length} />
            <StatCard label="Quá hạn" value={overdue.length} />
          </div>

          {/* Danh sách, nợ lớn đứng trước */}
          <DebtList debts={data.debts} />
        </>
      )}
    </>
  );
}
