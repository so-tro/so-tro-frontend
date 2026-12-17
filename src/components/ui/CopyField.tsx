"use client";

import { useState } from "react";
import { Button } from "./layout";

/** Ô chỉ đọc kèm nút sao chép, dùng cho địa chỉ hoặc khóa người dùng phải dán sang nơi khác. */
export function CopyField({ label, value }: { label: string; value: string }) {
  // ---- State ----
  const [copied, setCopied] = useState(false);

  // ---- Xử lý sự kiện ----
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Trình duyệt chặn clipboard: người dùng vẫn chọn và sao chép tay được.
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-muted">{label}</span>
      <div className="flex gap-2">
        <input
          readOnly
          value={value}
          aria-label={label}
          onFocus={(e) => e.target.select()}
          className="min-w-0 flex-1 rounded-xl border border-line bg-page px-3 py-2.5 font-mono text-[13px] outline-none"
        />
        <Button onClick={copy} className="shrink-0">
          {copied ? "Đã chép" : "Sao chép"}
        </Button>
      </div>
    </div>
  );
}
