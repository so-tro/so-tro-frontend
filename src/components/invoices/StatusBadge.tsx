import type { InvoiceStatus } from "@/lib/invoices";

/** Nhãn trạng thái hóa đơn. Quá hạn được ưu tiên hơn "Chờ thanh toán". */
export function StatusBadge({ status, overdue = false }: { status: InvoiceStatus; overdue?: boolean }) {
  const [label, style] = {
    Draft: ["Nháp", "bg-page text-muted"],
    Issued: overdue ? ["Quá hạn", "bg-danger-soft text-danger"] : ["Chờ thanh toán", "bg-warn-soft text-warn"],
    Void: ["Đã hủy", "bg-page text-muted line-through"],
  }[status];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>{label}</span>;
}
