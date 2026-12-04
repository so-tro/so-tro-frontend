import { formatNumber } from "@/lib/format";
import { Field } from "./form";

/** Ô nhập tiền: chỉ nhận chữ số, tự chèn dấu chấm hàng nghìn. */
export function MoneyField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
}) {
  return (
    <Field
      label={`${label} (đ)`}
      hint={hint}
      inputMode="numeric"
      value={formatNumber(value)}
      // Tối đa 9 chữ số, nằm trong giới hạn của API.
      onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "").slice(0, 9)))}
    />
  );
}
