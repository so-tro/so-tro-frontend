import { Card } from "@/components/ui/layout";
import { formatDate, formatMoney } from "@/lib/format";
import { paymentMethodLabels, type PaymentRecord } from "@/lib/invoices";

/** Các lần thu của hóa đơn, lần đã hủy bị gạch ngang. */
export function PaymentHistory({
  payments,
  onVoid,
}: {
  payments: PaymentRecord[];
  /** Có thì hiện nút hủy trên các lần thu còn hiệu lực. */
  onVoid?: (payment: PaymentRecord) => void;
}) {
  return (
    <Card title="Lịch sử thu">
      <div>
        {payments.map((payment) => (
          <div key={payment.id} className="flex items-start justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
            <div className="min-w-0 break-words">
              <div className={`text-sm font-semibold ${payment.voided ? "text-muted line-through" : ""}`}>
                {formatMoney(payment.amount)}
              </div>
              <div className="text-[13px] text-muted">
                {[formatDate(payment.paidOn), paymentMethodLabels[payment.method], payment.note]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
              {payment.voided && <div className="text-[13px] text-danger">Đã hủy: {payment.voidReason}</div>}
            </div>
            {onVoid && !payment.voided && (
              <button type="button" onClick={() => onVoid(payment)} className="shrink-0 text-sm text-danger">
                Hủy
              </button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
