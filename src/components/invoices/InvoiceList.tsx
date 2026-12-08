import Link from "next/link";
import { formatMoney } from "@/lib/format";
import type { InvoiceSummary } from "@/lib/invoices";
import { StatusBadge } from "./StatusBadge";

/** Danh sách hóa đơn của kỳ, bấm vào để xem chi tiết. */
export function InvoiceList({ invoices }: { invoices: InvoiceSummary[] }) {
  return (
    <section className="rounded-2xl border border-line bg-surface">
      {invoices.map((invoice) => (
        <Link
          key={invoice.id}
          href={`/invoices/${invoice.id}`}
          className="flex items-center gap-3 border-t border-line px-4 py-3.5 first:border-t-0 md:px-5"
        >
          <span className="w-14 shrink-0 text-[15px] font-bold">{invoice.roomCode}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{invoice.tenantName}</span>
            <span className="block truncate text-[13px] text-muted">
              {invoice.outdated ? (
                <span className="text-warn">Số liệu đã thay đổi, cần cập nhật</span>
              ) : (
                (invoice.code ?? "Chưa phát hành")
              )}
            </span>
          </span>
          <span className="shrink-0 text-right">
            <span className="block text-[15px] font-bold">{formatMoney(invoice.total)}</span>
            {/* Thu dở thì ghi thêm số còn thiếu */}
            {!invoice.carried && invoice.paidAmount > 0 && invoice.remaining > 0 && (
              <span className="block text-[13px] text-muted">Còn {formatMoney(invoice.remaining)}</span>
            )}
            <StatusBadge {...invoice} />
          </span>
        </Link>
      ))}
    </section>
  );
}
