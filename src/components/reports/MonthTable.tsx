import { Card } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { formatMoney, formatNumber } from "@/lib/format";
import type { MonthReport } from "@/lib/reports";

/** Bảng so sánh các kỳ, kỳ mới đứng trên. */
export function MonthTable({ months }: { months: MonthReport[] }) {
  return (
    <Card title="6 kỳ gần nhất">
      {/* Cuộn ngang trên màn hẹp */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="text-left text-[13px] text-muted">
              <th className="py-2 font-medium">Kỳ</th>
              <th className="py-2 text-right font-medium">Phải thu</th>
              <th className="py-2 text-right font-medium">Đã thu</th>
              <th className="py-2 text-right font-medium">Còn thiếu</th>
              <th className="py-2 text-right font-medium">Điện (kWh)</th>
              <th className="py-2 text-right font-medium">Nước (m³)</th>
            </tr>
          </thead>
          <tbody>
            {[...months].reverse().map((month) => (
              <tr key={month.period} className="border-t border-line">
                <td className="py-2.5 font-semibold">{formatMonth(month.period)}</td>
                <td className="py-2.5 text-right">{formatMoney(month.billed)}</td>
                <td className="py-2.5 text-right">{formatMoney(month.collected)}</td>
                <td className={`py-2.5 text-right ${month.outstanding > 0 ? "font-semibold text-warn" : ""}`}>
                  {formatMoney(month.outstanding)}
                </td>
                <td className="py-2.5 text-right">{formatNumber(month.electricity)}</td>
                <td className="py-2.5 text-right">{formatNumber(month.water)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
