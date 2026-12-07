"use client";

import { Button, InfoRow } from "@/components/ui/layout";
import { Modal } from "@/components/ui/Modal";
import { formatMoney } from "@/lib/format";
import type { Bill, BillLine } from "@/lib/readings";

/** Mô tả cách ra số tiền của một dòng, ví dụ "120 kWh × 4.000đ". */
function describe({ quantity, unit, unitPrice }: BillLine) {
  if (unit === "xe" && quantity === 0) return "miễn phí";
  const amount = `${quantity.toLocaleString("vi-VN")} ${unit}`;
  return unitPrice === null ? (unit === "lần" ? "" : amount) : `${amount} × ${formatMoney(unitPrice)}`;
}

/** Hộp thoại chi tiết tiền tạm tính của một phòng. */
export function BillDialog({ roomCode, bill, onClose }: { roomCode: string; bill: Bill; onClose: () => void }) {
  return (
    <Modal title={`Tạm tính phòng ${roomCode}`} onClose={onClose}>
      {/* Từng khoản */}
      <dl>
        {bill.lines.map((line, index) => (
          <InfoRow
            key={index}
            label={describe(line) ? `${line.name} (${describe(line)})` : line.name}
            value={formatMoney(line.amount)}
          />
        ))}
        <InfoRow label="Tổng cộng" value={<span className="text-lg">{formatMoney(bill.total)}</span>} />
      </dl>

      <p className="text-[13px] text-muted">
        Tính tròn tháng, chưa gồm nợ kỳ trước. Phí gửi xe đang tính 0đ. Đây chưa phải hóa đơn.
      </p>
      <div className="flex justify-end">
        <Button onClick={onClose}>Đóng</Button>
      </div>
    </Modal>
  );
}
