import { LinkList } from "@/components/layout/LinkList";
import { Card } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import type { InvoiceList } from "@/lib/invoices";

/** Việc còn lại của kỳ: chốt số, lập và phát hành hóa đơn. */
export function MonthTasks({ month, data }: { month: string; data: InvoiceList }) {
  const active = data.invoices.filter((invoice) => invoice.status !== "Void");
  const drafts = active.filter((invoice) => invoice.status === "Draft").length;
  const issued = active.length - drafts;

  const links = [
    ...(data.billingNotice ? [{ href: "/pricing", title: "Cấu hình giá", description: data.billingNotice }] : []),
    {
      href: "/readings",
      title: "Chốt số điện nước",
      description: data.missingRooms > 0 ? `${data.missingRooms} phòng chưa đủ số` : "Đã đủ số",
    },
    {
      href: `/invoices?month=${month}`,
      title: "Hóa đơn",
      description: [
        `${issued} đã phát hành`,
        drafts > 0 ? `${drafts} nháp chờ phát hành` : "",
        data.pendingRooms > 0 ? `${data.pendingRooms} phòng chưa lập` : "",
      ]
        .filter(Boolean)
        .join(" · "),
    },
  ];

  return (
    <Card title={`Việc của kỳ ${formatMonth(month)}`}>
      <LinkList links={links} />
    </Card>
  );
}
