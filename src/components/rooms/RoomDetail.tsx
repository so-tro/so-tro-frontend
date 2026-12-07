"use client";

import { useEffect, useRef } from "react";
import { Button, InfoRow } from "@/components/ui/layout";
import { formatDate, formatMoney } from "@/lib/format";
import type { Room } from "@/lib/rooms";

/** Chi tiết phòng đang chọn và các thao tác trên phòng đó. */
export function RoomDetail({
  room,
  scroll,
  onTenancy,
  onCheckout,
  onEdit,
}: {
  room: Room;
  /** Cuộn tới khung này, cho màn hình hẹp khi người dùng vừa chọn phòng. */
  scroll: boolean;
  /** Thêm khách (phòng trống) hoặc sửa thông tin khách. */
  onTenancy: () => void;
  onCheckout: () => void;
  onEdit: () => void;
}) {
  const { tenancy } = room;
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scroll) section.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [scroll]);

  return (
    <section
      ref={section}
      className="flex scroll-mb-24 flex-col gap-3 rounded-2xl border border-line bg-surface p-5 lg:w-[360px] lg:shrink-0"
    >
      {/* Tên phòng và trạng thái */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 break-words">
          <div className="text-[13px] text-muted">Chi tiết phòng</div>
          <h2 className="text-[22px] font-bold">Phòng {room.code}</h2>
        </div>
        <span
          className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            tenancy ? "bg-ok-soft text-ok" : "bg-page text-muted"
          }`}
        >
          {tenancy ? "Đang thuê" : "Trống"}
        </span>
      </div>

      {/* Thông tin khách và giá */}
      <dl>
        {tenancy ? (
          <>
            <InfoRow label="Khách thuê" value={tenancy.fullName} />
            <InfoRow label="Số điện thoại / Zalo" value={tenancy.phone ?? "Chưa có"} />
            <InfoRow label="Số người ở" value={`${tenancy.occupants} người`} />
            <InfoRow label="Ngày vào" value={formatDate(tenancy.startDate)} />
            <InfoRow label="Giá thuê" value={formatMoney(tenancy.rentAmount)} />
            <InfoRow label="Tiền cọc" value={formatMoney(tenancy.depositAmount)} />
          </>
        ) : (
          <InfoRow label="Giá thuê" value={formatMoney(room.baseRent)} />
        )}
      </dl>

      {/* Thao tác với khách */}
      {tenancy ? (
        <div className="flex gap-2.5">
          <Button variant="soft" className="flex-1" onClick={onTenancy}>
            Sửa thông tin
          </Button>
          <Button variant="danger" className="flex-1" onClick={onCheckout}>
            Trả phòng
          </Button>
        </div>
      ) : (
        <Button variant="primary" onClick={onTenancy}>
          Thêm khách
        </Button>
      )}

      {/* Thao tác với phòng */}
      <Button onClick={onEdit}>Sửa phòng</Button>
    </section>
  );
}
