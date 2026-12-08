import { StatCard } from "@/components/ui/layout";
import { formatMoney } from "@/lib/format";
import { collectedPercent, type MonthReport } from "@/lib/reports";

/** Phải thu, đã thu, còn thiếu của một kỳ và thanh tiến độ. Dùng ở Tổng quan và Báo cáo. */
export function MonthSummary({ month }: { month: MonthReport }) {
  const percent = collectedPercent(month);

  return (
    <div className="flex flex-col gap-3">
      {/* Ba con số */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard label="Phải thu" value={formatMoney(month.billed)} note={`${month.invoices} hóa đơn`} />
        <StatCard label="Đã thu" value={formatMoney(month.collected)} note={`${percent}% phải thu`} />
        <StatCard
          label="Còn thiếu"
          value={formatMoney(month.outstanding)}
          note={`${month.invoices - month.paidInvoices} phòng chưa đủ`}
        />
      </div>

      {/* Tiến độ thu */}
      {month.invoices > 0 && (
        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="text-sm font-semibold">
            {month.paidInvoices} / {month.invoices} phòng đã thanh toán đủ
          </div>
          <div
            role="progressbar"
            aria-label="Tiến độ thu tiền"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-2 overflow-hidden rounded-full bg-line"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
