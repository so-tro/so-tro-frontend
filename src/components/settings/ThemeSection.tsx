"use client";

import { Card } from "@/components/ui/layout";
import { Segmented } from "@/components/ui/Segmented";
import { useTheme } from "@/components/ui/useTheme";
import type { Theme } from "@/lib/theme";

// Các lựa chọn giao diện.
const options: { value: Theme; label: string }[] = [
  { value: "system", label: "Theo thiết bị" },
  { value: "light", label: "Sáng" },
  { value: "dark", label: "Tối" },
];

/** Khối "Giao diện": chọn sáng, tối hoặc theo thiết bị. Lưu trên trình duyệt này. */
export function ThemeSection() {
  const [theme, setTheme] = useTheme();

  return (
    <Card title="Giao diện">
      <Segmented value={theme} options={options} onChange={setTheme} />
      <p className="text-[13px] text-muted">
        “Theo thiết bị” dùng chế độ sáng hoặc tối của hệ điều hành. Lựa chọn chỉ áp dụng trên trình duyệt này.
      </p>
    </Card>
  );
}
