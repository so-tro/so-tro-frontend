"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { MonthSummary } from "@/components/reports/MonthSummary";
import { MonthTable } from "@/components/reports/MonthTable";
import { SummaryText } from "@/components/reports/SummaryText";
import { useReport } from "@/components/reports/useReport";
import { Card, InfoRow, LoadError, PageHeader } from "@/components/ui/layout";
import { formatMonth, MonthPicker, thisMonth } from "@/components/ui/MonthPicker";
import { formatMoney } from "@/lib/format";
import type { Property } from "@/lib/properties";

export default function ReportsPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="xem báo cáo">{(property) => <PropertyReport property={property} />}</CurrentProperty>
    </AppShell>
  );
}

/** Báo cáo một nhà theo kỳ. */
function PropertyReport({ property }: { property: Property }) {
  // ---- State ----
  const [month, setMonth] = useState(thisMonth());
  const { data, error, reload } = useReport(property.id, month);
  const current = data?.report.months.at(-1);

  return (
    <>
      {/* Tiêu đề và chọn kỳ */}
      <PageHeader title="Báo cáo" subtitle={property.name}>
        <MonthPicker value={month} onChange={setMonth} />
      </PageHeader>

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data || !current ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : (
        <>
          <MonthSummary month={current} />
          <MonthTable months={data.report.months} />

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {/* Tiền nhận trong tháng */}
            <Card title={`Tiền nhận trong tháng ${formatMonth(month)}`}>
              <dl>
                <InfoRow label="Tiền mặt" value={formatMoney(data.report.received.cash)} />
                <InfoRow label="Chuyển khoản" value={formatMoney(data.report.received.bankTransfer)} />
                <InfoRow label="Trừ từ tiền cọc" value={formatMoney(data.report.received.deposit)} />
              </dl>
              <p className="text-[13px] text-muted">Tính theo ngày thu, gồm cả tiền trả nợ các kỳ trước.</p>
            </Card>

            <SummaryText
              propertyName={property.name}
              month={current}
              debts={data.debts}
              vacant={property.roomCount - property.occupiedCount}
            />
          </div>
        </>
      )}
    </>
  );
}
