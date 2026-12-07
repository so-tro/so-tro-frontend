import { OptionCards } from "@/components/ui/inputs";
import { Card } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import { formatDate, formatMoney } from "@/lib/format";
import type { ElectricityMode, Tariff } from "@/lib/pricing";
import { TariffTable } from "./TariffTable";

/** Chọn cách tính điện: giá phẳng hoặc bậc thang. */
export function ElectricitySection({
  mode,
  price,
  tariff,
  onModeChange,
  onPriceChange,
}: {
  mode: ElectricityMode;
  price: number;
  tariff: Tariff | null;
  onModeChange: (mode: ElectricityMode) => void;
  onPriceChange: (price: number) => void;
}) {
  return (
    <Card title="Giá điện">
      <OptionCards
        name="Cách tính điện"
        value={mode as ElectricityMode | "Shared"}
        onChange={(value) => value !== "Shared" && onModeChange(value)}
        options={[
          {
            value: "Flat",
            label: "Giá phẳng",
            description: `Một đơn giá cho mọi phòng. Dùng 120 kWh thành ${formatMoney(120 * price)}.`,
            content: mode === "Flat" && (
              <MoneyField label="Đơn giá mỗi kWh" value={price} onChange={onPriceChange} />
            ),
          },
          {
            value: "Tiered",
            label: "Bậc thang EVN",
            description: tariff
              ? `${tariff.name}, hiệu lực ${formatDate(tariff.effectiveFrom)}, chưa VAT.`
              : "Chưa có biểu giá bậc thang cho kỳ này.",
            content: tariff && <TariffTable tariff={tariff} />,
          },
          {
            value: "Shared",
            label: "Chia theo công-tơ tổng",
            description: "Chia hóa đơn EVN theo tỉ lệ kWh các phòng. Sắp có.",
            disabled: true,
          },
        ]}
      />
    </Card>
  );
}
