import { formatMoney, formatNumber } from "@/lib/format";
import type { Tariff } from "@/lib/pricing";

/** Bảng các bậc giá điện: bậc, khoảng kWh, đơn giá. */
export function TariffTable({ tariff }: { tariff: Tariff }) {
  return (
    <table className="w-full text-[13px] text-ink">
      <tbody>
        {tariff.tiers.map((tier, index) => {
          const from = index === 0 ? 0 : (tariff.tiers[index - 1].upToKwh ?? 0) + 1;
          return (
            <tr key={tier.tierNo} className="border-t border-line">
              <th scope="row" className="py-1.5 pr-2 text-left font-normal">
                Bậc {tier.tierNo}
              </th>
              <td className="py-1.5 pr-2 text-muted">
                {tier.upToKwh
                  ? `${formatNumber(from)}–${formatNumber(tier.upToKwh)} kWh`
                  : `Trên ${formatNumber(from - 1)} kWh`}
              </td>
              <td className="py-1.5 text-right font-semibold">{formatMoney(tier.unitPrice)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
