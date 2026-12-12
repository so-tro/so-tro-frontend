"use client";

import { useState } from "react";
import { MoneyField } from "@/components/ui/MoneyField";
import { Segmented } from "@/components/ui/Segmented";
import { formatMoney, formatNumber } from "@/lib/format";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Biểu giá và cách tính ----

/** Biểu giá điện sinh hoạt 5 bậc hiệu lực từ 1/11/2026, chưa VAT (xem spec mục 3.2). */
const tiers = [
  { upTo: 100, price: 1_901 },
  { upTo: 200, price: 2_289 },
  { upTo: 400, price: 2_894 },
  { upTo: 700, price: 3_456 },
  { upTo: Infinity, price: 3_844 },
];

/** Chia số kWh vào cả 5 bậc; bậc không dùng tới có used = 0. */
function splitTiers(kwh: number) {
  let from = 0;
  return tiers.map((tier, index) => {
    const used = Math.max(0, Math.min(kwh, tier.upTo) - from);
    const range = tier.upTo === Infinity ? `trên ${from}` : `${from + 1}–${tier.upTo}`;
    from = tier.upTo;
    return { tier: index + 1, range, used, price: tier.price, amount: used * tier.price };
  });
}

type Mode = "Tiered" | "Flat";

const MAX_KWH = 800;

/** Máy tính thử tiền điện: kéo số kWh, so giá bậc thang EVN với giá phẳng của nhà trọ. */
export function ElectricityCalculator() {
  // ---- State ----
  const [kwh, setKwh] = useState(300);
  const [mode, setMode] = useState<Mode>("Tiered");
  const [flatPrice, setFlatPrice] = useState(3_500);

  // ---- Tính tiền ----
  const rows = splitTiers(kwh);
  const tieredTotal = rows.reduce((sum, row) => sum + row.amount, 0);
  const flatTotal = kwh * flatPrice;
  const total = mode === "Tiered" ? tieredTotal : flatTotal;
  const maxAmount = Math.max(...rows.map((row) => row.amount), 1);

  return (
    <LandingSection id="gia-dien" className="bg-surface">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
        {/* Lời giới thiệu */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Giá điện"
            title="Tính đúng biểu giá EVN 5 bậc mới"
            description="Từ 1/11/2026 giá điện sinh hoạt còn 5 bậc. Sổ Trọ lưu biểu giá theo ngày hiệu lực và chụp lại đơn giá vào từng hóa đơn, nên khi giá đổi, hóa đơn cũ vẫn giữ nguyên."
          />
          <p className="text-sm leading-relaxed text-muted">
            Kéo thanh bên cạnh để tính thử. Phần lớn nhà trọ tính giá phẳng, nhưng bạn có thể đổi sang bậc thang cho từng
            nhà bất cứ lúc nào.
          </p>
        </div>

        {/* Máy tính */}
        <div className="flex flex-col gap-6 rounded-3xl border border-line bg-page p-5 sm:p-7">
          {/* Chọn cách tính */}
          <Segmented<Mode>
            value={mode}
            onChange={setMode}
            options={[
              { value: "Tiered", label: "Bậc thang EVN" },
              { value: "Flat", label: "Giá phẳng" },
            ]}
          />

          {/* Thanh kéo số kWh */}
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <label htmlFor="kwh" className="text-sm text-muted">
                Phòng dùng trong tháng
              </label>
              <span className="text-2xl font-bold">{formatNumber(kwh)} kWh</span>
            </div>
            <input
              id="kwh"
              type="range"
              min={0}
              max={MAX_KWH}
              step={10}
              value={kwh}
              onChange={(e) => setKwh(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted">
              <span>0</span>
              <span>{MAX_KWH} kWh</span>
            </div>
          </div>

          {/* Chi tiết theo cách tính */}
          {mode === "Tiered" ? (
            <ul className="flex flex-col gap-2.5">
              {rows.map((row) => (
                <li key={row.tier} className={`flex flex-col gap-1 ${row.used ? "" : "opacity-40"}`}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span>
                      <b>Bậc {row.tier}</b> <span className="text-muted">· {row.range} kWh · {formatMoney(row.price)}</span>
                    </span>
                    <span className="font-semibold">{formatMoney(row.amount)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-primary-soft">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${(row.amount / maxAmount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <MoneyField label="Đơn giá mỗi kWh" value={flatPrice} onChange={setFlatPrice} />
          )}

          {/* Tổng tiền và so sánh */}
          <div className="flex flex-col gap-1 border-t border-line pt-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">
                Tiền điện
                {mode === "Tiered" && <span className="block text-xs font-normal text-muted">Chưa gồm VAT</span>}
              </span>
              <span className="text-3xl font-bold text-primary">{formatMoney(total)}</span>
            </div>
            <p className="text-right text-[13px] text-muted">
              {mode === "Tiered"
                ? `Nếu tính giá phẳng ${formatMoney(flatPrice)}/kWh: ${formatMoney(flatTotal)}`
                : `Nếu tính bậc thang EVN: ${formatMoney(tieredTotal)} (chưa VAT)`}
            </p>
          </div>
        </div>
      </div>
    </LandingSection>
  );
}
