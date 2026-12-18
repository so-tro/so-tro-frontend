import { formatMonth } from "@/components/ui/MonthPicker";
import { Button } from "@/components/ui/layout";
import { formatDateTime, formatMoney } from "@/lib/format";
import { channelLabels, toneOf, type Reminder, type Tone } from "@/lib/reminders";

const toneStyle: Record<Tone, string> = {
  soon: "bg-warn-soft text-warn",
  polite: "bg-warn-soft text-warn",
  firm: "bg-danger-soft text-danger",
  final: "bg-danger-soft text-danger",
};

/** Danh sách phòng còn nợ, mỗi dòng có nút Nhắc nợ. */
export function ReminderList({
  reminders,
  onRemind,
}: {
  reminders: Reminder[];
  onRemind: (reminder: Reminder) => void;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface">
      {reminders.map((item) => (
        <article
          key={item.invoiceId}
          className="flex flex-col gap-3 border-t border-line px-4 py-3.5 first:border-t-0 md:flex-row md:items-center md:justify-between md:px-5"
        >
          {/* Phòng, khách và số tiền */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="w-12 shrink-0 text-[15px] font-bold">{item.roomCode}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{item.tenantName}</span>
              <span className="block text-[13px] text-muted">
                {item.phone ?? "Chưa có số điện thoại"} · kỳ {formatMonth(item.period)}
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[15px] font-bold">{formatMoney(item.amount)}</span>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${toneStyle[toneOf(item.daysOverdue)]}`}
              >
                {item.daysOverdue > 0 ? `Quá hạn ${item.daysOverdue} ngày` : "Chưa quá hạn"}
              </span>
            </span>
          </div>

          {/* Lần nhắc gần nhất và nút */}
          <div className="flex items-center justify-between gap-3 md:justify-end">
            <span className="min-w-0 text-[13px] text-muted md:max-w-44 md:text-right">
              {item.lastRemindedAt
                ? `Đã nhắc ${item.remindCount} lần, gần nhất ${formatDateTime(item.lastRemindedAt)} (${channelLabels[item.lastChannel!]})`
                : "Chưa nhắc"}
            </span>
            <Button variant="primary" className="shrink-0" onClick={() => onRemind(item)}>
              Nhắc nợ
            </Button>
          </div>
        </article>
      ))}
    </section>
  );
}
