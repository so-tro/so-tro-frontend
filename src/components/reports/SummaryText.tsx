"use client";

import { useState } from "react";
import { Button, Card } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { formatMoney } from "@/lib/format";
import type { DebtList } from "@/lib/invoices";
import { collectedPercent, type MonthReport } from "@/lib/reports";

/** Tin tóm tắt để chủ trọ chép và tự gửi qua Zalo cho người quản lý cùng. */
export function SummaryText({
  propertyName,
  month,
  debts,
  vacant,
}: {
  propertyName: string;
  month: MonthReport;
  debts: DebtList;
  vacant: number;
}) {
  /** Nội dung đã chép, để nút báo lại khi số liệu đổi. */
  const [copied, setCopied] = useState("");

  // ---- Soạn tin: tối đa 5 phòng nợ nhiều nhất ----
  const text = [
    `Báo cáo kỳ ${formatMonth(month.period)} · ${propertyName}`,
    `Phải thu: ${formatMoney(month.billed)}`,
    `Đã thu: ${formatMoney(month.collected)} (${collectedPercent(month)}%)`,
    `Còn thiếu kỳ này: ${formatMoney(month.outstanding)}`,
    `Tổng công nợ hiện tại: ${formatMoney(debts.total)} (${debts.debts.length} phòng)`,
    ...debts.debts.slice(0, 5).map((debt) => `- Phòng ${debt.roomCode} ${debt.tenantName}: ${formatMoney(debt.amount)}`),
    `Phòng trống: ${vacant}`,
  ].join("\n");

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(text);
  }

  return (
    <Card title="Tin tóm tắt">
      <pre className="whitespace-pre-wrap rounded-xl bg-page p-3.5 font-sans text-sm">{text}</pre>
      <Button variant="soft" onClick={copy}>
        {copied === text ? "Đã chép" : "Chép tin"}
      </Button>
    </Card>
  );
}
