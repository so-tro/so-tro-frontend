import { Field } from "@/components/ui/form";
import { OptionCards } from "@/components/ui/inputs";
import { Card } from "@/components/ui/layout";
import { MoneyField } from "@/components/ui/MoneyField";
import type { WaterMode } from "@/lib/pricing";

const priceLabels: Record<WaterMode, string> = {
  PerCubicMeter: "Đơn giá mỗi m³",
  PerPerson: "Đơn giá mỗi người",
  PerRoom: "Tiền nước mỗi phòng mỗi tháng",
};

/** Chọn cách tính nước và đơn giá. */
export function WaterSection({
  mode,
  price,
  minimum,
  onChange,
}: {
  mode: WaterMode;
  price: number;
  minimum: number;
  onChange: (value: { waterMode?: WaterMode; waterPrice?: number; waterMinimum?: number }) => void;
}) {
  // ---- Đơn giá của cách đang chọn, hiện bên trong thẻ ----
  const inputs = (
    <>
      <MoneyField label={priceLabels[mode]} value={price} onChange={(waterPrice) => onChange({ waterPrice })} />
      {mode === "PerCubicMeter" && (
        <Field
          label="Số m³ tối thiểu"
          inputMode="numeric"
          value={minimum || ""}
          onChange={(e) => onChange({ waterMinimum: Math.min(Number(e.target.value.replace(/\D/g, "")), 100) })}
          hint="Để trống nếu không tính tối thiểu"
        />
      )}
    </>
  );

  const options: { value: WaterMode; label: string; description: string }[] = [
    { value: "PerCubicMeter", label: "Theo m³", description: "Số m³ × đơn giá." },
    { value: "PerPerson", label: "Theo đầu người", description: "Số người trong phòng × giá mỗi người." },
    { value: "PerRoom", label: "Cố định theo phòng", description: "Một số tiền mỗi tháng." },
  ];

  return (
    <Card title="Giá nước">
      <OptionCards<WaterMode>
        name="Cách tính nước"
        value={mode}
        onChange={(waterMode) => onChange({ waterMode })}
        options={options.map((option) => ({ ...option, content: option.value === mode && inputs }))}
      />
    </Card>
  );
}
