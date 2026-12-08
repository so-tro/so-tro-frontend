import { Notice } from "@/components/ui/form";
import { Card } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { formatDate, formatMoney } from "@/lib/format";
import type { PublicInvoice } from "@/lib/invoices";
import { PaymentQr } from "./PaymentQr";

/** Phần đầu trang người thuê: còn phải trả bao nhiêu và trả thế nào. */
export function AmountDue({ invoice }: { invoice: PublicInvoice }) {
  if (invoice.carriedToPeriod)
    return (
      <Notice tone="warn">
        Số còn lại của tháng này đã cộng vào hóa đơn tháng {formatMonth(invoice.carriedToPeriod)}. Bạn thanh toán theo
        hóa đơn đó.
      </Notice>
    );

  if (invoice.remaining <= 0)
    return (
      <Notice tone="success">
        {invoice.remaining < 0
          ? `Bạn đang trả dư ${formatMoney(-invoice.remaining)}, số này sẽ trừ vào hóa đơn sau.`
          : "Hóa đơn đã thanh toán đủ. Cảm ơn bạn!"}
      </Notice>
    );

  return (
    <Card title="Số tiền cần thanh toán">
      <div className="text-3xl font-bold">{formatMoney(invoice.remaining)}</div>
      <div className="text-sm text-muted">Hạn {formatDate(invoice.dueDate)}</div>
      {invoice.payment && <PaymentQr payment={invoice.payment} />}
    </Card>
  );
}
