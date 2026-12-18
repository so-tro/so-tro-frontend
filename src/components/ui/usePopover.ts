"use client";

import { useEffect, useRef, useState } from "react";

/** Trạng thái mở, đóng của một cửa sổ nổi: đóng khi bấm ra ngoài hoặc nhấn Esc. `ref` gắn vào khung bao cả nút và cửa sổ. */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Hộp thoại bên ngoài cũng đóng khi nhấn Esc, nên chặn để chỉ đóng lịch.
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open]);

  return { open, setOpen, ref };
}
