"use client";

import { Notice } from "@/components/ui/form";
import { Button, InfoRow, SidePanel } from "@/components/ui/layout";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatDate, formatMoney } from "@/lib/format";
import { deleteRoom, type Room } from "@/lib/rooms";

/** Chi tiết phòng đang chọn và các thao tác trên phòng đó. */
export function RoomDetail({
  room,
  onTenancy,
  onCheckout,
  onEdit,
  onDeleted,
}: {
  room: Room;
  /** Thêm khách (phòng trống) hoặc sửa thông tin khách. */
  onTenancy: () => void;
  onCheckout: () => void;
  onEdit: () => void;
  onDeleted: () => Promise<void>;
}) {
  const { loading, error, run } = useSubmit();
  const { tenancy } = room;

  // ---- Xóa phòng ----
  function remove() {
    if (!window.confirm(`Xóa phòng ${room.code}?`)) return;
    run(async () => {
      await deleteRoom(room.id);
      await onDeleted();
    });
  }

  return (
    <SidePanel title={`Phòng ${room.code}`} scroll>
      <div className="flex flex-col gap-3">
        {error && <Notice tone="error">{error.message}</Notice>}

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
            <>
              <InfoRow label="Trạng thái" value="Trống" />
              <InfoRow label="Giá thuê" value={formatMoney(room.baseRent)} />
            </>
          )}
        </dl>

        {/* Thao tác với khách */}
        {tenancy ? (
          <div className="flex gap-2.5">
            <Button variant="soft" className="flex-1" onClick={onTenancy}>
              Sửa thông tin
            </Button>
            <Button className="flex-1" onClick={onCheckout}>
              Trả phòng
            </Button>
          </div>
        ) : (
          <Button variant="primary" onClick={onTenancy}>
            Thêm khách
          </Button>
        )}

        {/* Thao tác với phòng */}
        <div className="flex gap-2.5">
          <Button className="flex-1" onClick={onEdit}>
            Sửa phòng
          </Button>
          {!tenancy && (
            <Button variant="danger" className="flex-1" disabled={loading} onClick={remove}>
              Xóa phòng
            </Button>
          )}
        </div>
      </div>
    </SidePanel>
  );
}
