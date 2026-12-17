import Link from "next/link";
import { formatMonth } from "@/components/ui/MonthPicker";
import { Button } from "@/components/ui/layout";
import { reasonLabels, type BankTransaction } from "@/lib/bankFeed";
import { formatDateTime, formatMoney } from "@/lib/format";

/** Danh sách giao dịch ngân hàng. Giao dịch chờ có nút gán, bỏ qua, đối soát lại. */
export function TransactionList({
  transactions,
  busy,
  onAssign,
  onIgnore,
  onRematch,
}: {
  transactions: BankTransaction[];
  busy: boolean;
  onAssign: (transaction: BankTransaction) => void;
  onIgnore: (transaction: BankTransaction) => void;
  onRematch: (transaction: BankTransaction) => void;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface">
      {transactions.map((transaction) => (
        <article
          key={transaction.id}
          className="flex flex-col gap-3 border-t border-line px-4 py-3.5 first:border-t-0 md:px-5"
        >
          {/* Số tiền, nội dung, thời điểm */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold">{transaction.content || "(không có nội dung)"}</p>
              <p className="mt-0.5 text-[13px] text-muted">{formatDateTime(transaction.transferredAt)}</p>
            </div>
            <p className="shrink-0 text-[15px] font-bold">{formatMoney(transaction.amount)}</p>
          </div>

          {/* Kết quả đối soát */}
          <Outcome transaction={transaction} />

          {/* Thao tác với giao dịch đang chờ */}
          {transaction.status === "Pending" && (
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" disabled={busy} onClick={() => onAssign(transaction)}>
                Gán hóa đơn
              </Button>
              <Button disabled={busy} onClick={() => onRematch(transaction)}>
                Đối soát lại
              </Button>
              <Button disabled={busy} onClick={() => onIgnore(transaction)}>
                Bỏ qua
              </Button>
            </div>
          )}
          {transaction.status === "Ignored" && transaction.reason !== "Outgoing" && (
            <div>
              <Button disabled={busy} onClick={() => onAssign(transaction)}>
                Gán hóa đơn
              </Button>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

/** Một dòng nói giao dịch đã vào hóa đơn nào hoặc vì sao chưa khớp. */
function Outcome({ transaction }: { transaction: BankTransaction }) {
  const { invoice, reason, status } = transaction;

  if (status === "Matched" && invoice) {
    return (
      <p className="text-[13px]">
        <span className="font-semibold text-ok">Đã ghi thu</span> vào{" "}
        <Link href={`/invoices/${invoice.id}`} className="font-semibold text-primary-ink">
          phòng {invoice.roomCode} · {formatMonth(invoice.period)}
        </Link>
        <span className="text-muted"> · {invoice.tenantName}</span>
      </p>
    );
  }
  return (
    <p className="text-[13px] text-muted">
      <span className={`font-semibold ${status === "Pending" ? "text-warn" : ""}`}>
        {status === "Pending" ? "Chờ xử lý" : "Đã bỏ qua"}
      </span>
      {reason && ` · ${reasonLabels[reason]}`}
    </p>
  );
}
