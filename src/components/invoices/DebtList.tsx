import Link from "next/link";
import { formatMonth } from "@/components/ui/MonthPicker";
import { formatDate, formatMoney } from "@/lib/format";
import type { Debt } from "@/lib/invoices";

/** Danh sách phòng còn nợ, bấm vào để mở hóa đơn và thu tiền. */
export function DebtList({ debts }: { debts: Debt[] }) {
  return (
    <section className="rounded-2xl border border-line bg-surface">
      {debts.map((debt) => (
        <Link
          key={debt.invoiceId}
          href={`/invoices/${debt.invoiceId}`}
          className="flex items-center gap-3 border-t border-line px-4 py-3.5 first:border-t-0 md:px-5"
        >
          <span className="w-14 shrink-0 text-[15px] font-bold">{debt.roomCode}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{debt.tenantName}</span>
            <span className="block text-[13px] text-muted">
              Đến kỳ {formatMonth(debt.period)} · hạn {formatDate(debt.sinceDueDate)}
            </span>
          </span>
          <span className="shrink-0 text-right">
            <span className="block text-[15px] font-bold">{formatMoney(debt.amount)}</span>
            {debt.daysOverdue > 0 ? (
              <span className="text-xs font-semibold text-danger">Quá hạn {debt.daysOverdue} ngày</span>
            ) : (
              <span className="text-xs text-muted">Chưa quá hạn</span>
            )}
          </span>
        </Link>
      ))}
    </section>
  );
}
