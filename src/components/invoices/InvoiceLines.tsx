import { formatMoney } from "@/lib/format";
import type { InvoiceLine } from "@/lib/invoices";
import { describeBillLine } from "@/lib/readings";

/** Mô tả cách ra số tiền, ví dụ "50 kWh × 4.000đ · Số cũ 100 · số mới 150". */
function describe(line: InvoiceLine) {
  if (line.kind === "Adjustment") return line.amount < 0 ? "Giảm trừ" : "Khoản phát sinh";
  const formula = describeBillLine(line);
  return [formula, line.note].filter(Boolean).join(" · ");
}

/** Bảng các khoản và tổng cộng, dùng cho cả chủ trọ lẫn người thuê. */
export function InvoiceLines({
  lines,
  total,
  onRemove,
}: {
  lines: InvoiceLine[];
  total: number;
  /** Có thì hiện nút bỏ trên các khoản thêm tay. */
  onRemove?: (line: InvoiceLine) => void;
}) {
  return (
    <div>
      {/* Từng khoản */}
      {lines.map((line) => (
        <div key={line.id} className="flex items-start justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
          <div className="min-w-0 break-words">
            <div className="text-sm font-semibold">{line.name}</div>
            <div className="text-[13px] text-muted">{describe(line)}</div>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-sm font-semibold">
            {formatMoney(line.amount)}
            {onRemove && line.kind === "Adjustment" && (
              <button type="button" onClick={() => onRemove(line)} aria-label={`Bỏ khoản ${line.name}`} className="text-danger">
                ✕
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Tổng */}
      <div className="flex justify-between gap-3 border-t-2 border-line pt-3 text-lg font-bold">
        <span>Tổng cộng</span>
        <span>{formatMoney(total)}</span>
      </div>
    </div>
  );
}
