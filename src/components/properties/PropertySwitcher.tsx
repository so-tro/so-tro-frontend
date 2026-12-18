"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { useProperties } from "./PropertyContext";

/** Ô "Nhà trọ đang xem" ở sidebar và thanh trên của điện thoại, bấm để mở danh sách các nhà. */
export function PropertySwitcher() {
  const { properties, error, current, select } = useProperties();

  // ---- State ----
  const [open, setOpen] = useState(false);
  /** Dòng đang được tô sáng khi dùng bàn phím. */
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  // ---- Đóng khi bấm ra ngoài ----
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // Đang tải thì giữ chỗ để ô không nhảy ra sau; tải lỗi thì để trang báo lỗi.
  if (!properties) return error ? null : <Skeleton className="h-[76px] rounded-xl" />;

  // Chưa có nhà nào: dẫn đến trang thêm nhà.
  if (!current)
    return (
      <Link href="/properties" className="rounded-xl border border-dashed border-line px-3 py-2.5 text-sm font-semibold">
        Thêm nhà trọ đầu tiên
      </Link>
    );

  // ---- Xử lý sự kiện ----
  function toggle() {
    if (!open) setActive(Math.max(0, properties!.findIndex((property) => property.id === current!.id)));
    setOpen(!open);
  }

  function choose(id: string) {
    select(id);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = properties!.length - 1;
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return toggle();
      setActive((index) => (e.key === "ArrowDown" ? Math.min(last, index + 1) : Math.max(0, index - 1)));
    } else if (e.key === "Home" && open) setActive(0);
    else if (e.key === "End" && open) setActive(last);
    else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(properties![active].id);
    }
  }

  return (
    <div ref={root} className="relative min-w-0">
      {/* Nhà đang chọn */}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className="flex w-full flex-col gap-0.5 rounded-xl border border-line bg-page px-3 py-2 text-left focus-visible:border-primary focus-visible:outline-none"
      >
        <span className="text-xs text-muted">Nhà trọ đang xem</span>
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[15px] font-semibold">{current.name}</span>
          <Chevron open={open} />
        </span>
        <span className="truncate text-xs text-muted">
          {current.addressLine}, {current.ward}
        </span>
      </button>

      {/* Danh sách các nhà */}
      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          <ul id={listId} role="listbox" aria-label="Chọn nhà trọ" className="max-h-72 overflow-y-auto p-1">
            {properties.map((property, index) => {
              const selected = property.id === current.id;
              return (
                <li
                  key={property.id}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={selected}
                  onClick={() => choose(property.id)}
                  onPointerMove={() => setActive(index)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 ${
                    index === active ? "bg-primary-soft" : ""
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm ${selected ? "font-bold text-primary-ink" : "font-semibold"}`}>
                      {property.name}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {property.addressLine}, {property.ward}
                    </span>
                  </span>
                  {selected && <Tick />}
                </li>
              );
            })}
          </ul>
          <Link
            href="/properties"
            onClick={() => setOpen(false)}
            className="block border-t border-line px-3.5 py-2.5 text-[13px] font-semibold text-primary-ink"
          >
            Thêm hoặc sửa nhà trọ
          </Link>
        </div>
      )}
    </div>
  );
}

/** Mũi tên chỉ xuống, lật lên khi danh sách mở. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** Dấu tick đánh dấu nhà đang chọn. */
function Tick() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-primary"
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
