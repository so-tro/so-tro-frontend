import type { InvoiceStatus } from "@/lib/invoices";

type Props = {
  status: InvoiceStatus;
  overdue: boolean;
  paidAmount: number;
  remaining: number;
  carried: boolean;
};

/** Nhãn và màu theo trạng thái cùng số đã thu. */
function badge({ status, overdue, paidAmount, remaining, carried }: Props): [string, string] {
  if (status === "Draft") return ["Nháp", "bg-page text-muted"];
  if (status === "Void") return ["Đã hủy", "bg-page text-muted line-through"];
  if (carried) return ["Chuyển kỳ sau", "bg-page text-muted"];
  if (remaining < 0) return ["Trả dư", "bg-ok-soft text-ok"];
  if (remaining === 0) return ["Đã thanh toán", "bg-ok-soft text-ok"];
  if (overdue) return ["Quá hạn", "bg-danger-soft text-danger"];
  if (paidAmount > 0) return ["Thu một phần", "bg-primary-soft text-primary-ink"];
  return ["Chờ thanh toán", "bg-warn-soft text-warn"];
}

/** Nhãn trạng thái hóa đơn. */
export function StatusBadge(props: Props) {
  const [label, style] = badge(props);
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>{label}</span>;
}
