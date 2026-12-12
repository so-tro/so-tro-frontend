"use client";

import Link from "next/link";
import { Skeleton } from "@/components/ui/Skeleton";
import { useProperties } from "./PropertyContext";

/** Ô "Nhà trọ đang xem" ở sidebar và thanh trên của điện thoại. */
export function PropertySwitcher() {
  const { properties, error, current, select } = useProperties();

  // Đang tải thì giữ chỗ để ô không nhảy ra sau; tải lỗi thì để trang báo lỗi.
  if (!properties) return error ? null : <Skeleton className="h-[76px] rounded-xl" />;

  // Chưa có nhà nào: dẫn đến trang thêm nhà.
  if (!current)
    return (
      <Link href="/properties" className="rounded-xl border border-dashed border-line px-3 py-2.5 text-sm font-semibold">
        Thêm nhà trọ đầu tiên
      </Link>
    );

  return (
    <label className="flex flex-col gap-0.5 rounded-xl border border-line bg-page px-3 py-2">
      <span className="text-xs text-muted">Nhà trọ đang xem</span>
      <select
        value={current.id}
        onChange={(e) => select(e.target.value)}
        className="max-w-full truncate bg-page text-[15px] font-semibold outline-none"
      >
        {properties.map((property) => (
          <option key={property.id} value={property.id}>
            {property.name}
          </option>
        ))}
      </select>
      <span className="truncate text-xs text-muted">
        {current.addressLine}, {current.ward}
      </span>
    </label>
  );
}
