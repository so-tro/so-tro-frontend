"use client";

import { useEffect, useState } from "react";
import { NavIcon } from "@/components/layout/NavIcon";
import { Button, InfoRow } from "@/components/ui/layout";
import { formatMoney } from "@/lib/format";
import { listDebts } from "@/lib/invoices";
import type { Property } from "@/lib/properties";

/** Thẻ một nhà trọ trong danh sách. */
export function PropertyCard({
  property,
  viewing,
  onOpen,
  onEdit,
}: {
  property: Property;
  /** Đây là nhà đang xem. */
  viewing: boolean;
  onOpen: () => void;
  onEdit: () => void;
}) {
  /** Tổng nợ của nhà; null khi đang tải hoặc tải lỗi. */
  const [debt, setDebt] = useState<number | null>(null);

  useEffect(() => {
    listDebts(property.id).then(
      (result) => setDebt(result.total),
      () => setDebt(null),
    );
  }, [property.id]);

  return (
    <section
      className={`flex flex-col gap-3 rounded-2xl border-2 bg-surface p-5 ${
        viewing ? "border-primary" : "border-line"
      }`}
    >
      {/* Tên, địa chỉ và nhãn "Đang xem" */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-ink">
            <NavIcon>
              <path d="M4 21V5l8-3 8 3v16 M9 21v-5h6v5 M8 9h2 M14 9h2 M8 13h2 M14 13h2" />
            </NavIcon>
          </span>
          <div className="min-w-0 break-words">
            <h2 className="text-[17px] font-bold">{property.name}</h2>
            <p className="text-[13px] text-muted">
              {property.addressLine}, {property.ward}, {property.province}
            </p>
          </div>
        </div>
        {viewing && (
          <span className="whitespace-nowrap rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">
            Đang xem
          </span>
        )}
      </div>

      {/* Số liệu */}
      <dl>
        <InfoRow label="Phòng" value={property.roomCount} />
        <InfoRow label="Đang thuê" value={`${property.occupiedCount} / ${property.roomCount}`} />
        <InfoRow label="Còn nợ" value={debt === null ? "–" : formatMoney(debt)} />
      </dl>

      {/* Thao tác */}
      <div className="mt-auto flex gap-2.5">
        <Button variant="soft" className="flex-1" onClick={onOpen}>
          Mở
        </Button>
        <Button className="flex-1" onClick={onEdit}>
          Sửa
        </Button>
      </div>
    </section>
  );
}
