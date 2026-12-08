/** Tháng hiện tại của máy, dạng yyyy-mm. */
export function thisMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** "2026-11-01" hoặc "2026-11" thành "11/2026". */
export const formatMonth = (value: string) => `${value.slice(5, 7)}/${value.slice(0, 4)}`;

/** Ô chọn kỳ, không cho chọn tháng chưa tới. */
export function MonthPicker({ value, onChange }: { value: string; onChange: (month: string) => void }) {
  return (
    <input
      type="month"
      aria-label="Kỳ"
      value={value}
      max={thisMonth()}
      onChange={(e) => e.target.value && onChange(e.target.value)}
      className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm font-semibold"
    />
  );
}
