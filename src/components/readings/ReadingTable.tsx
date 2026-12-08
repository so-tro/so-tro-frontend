"use client";

import { formatMoney } from "@/lib/format";
import { meterLabels, type MeterKind, type ReadingRoom } from "@/lib/readings";
import { isChanged, meterKey, meterOf, type Drafts, type MeterDraft } from "./draft";
import { MeterInput } from "./MeterInput";

/** Bảng nhập số và tiền tạm tính: mỗi phòng một dòng trên màn rộng, một thẻ trên màn hẹp. */
export function ReadingTable({
  rooms,
  kinds,
  drafts,
  saved,
  onChange,
  onReplace,
  onShowBill,
}: {
  rooms: ReadingRoom[];
  kinds: MeterKind[];
  drafts: Drafts;
  /** Số đã lưu, để biết dòng nào đang sửa dở. */
  saved: Drafts;
  onChange: (key: string, draft: MeterDraft) => void;
  onReplace: (room: ReadingRoom, kind: MeterKind) => void;
  onShowBill: (room: ReadingRoom) => void;
}) {
  const columns =
    kinds.length === 2 ? "xl:grid-cols-[110px_1fr_1fr_130px]" : "xl:grid-cols-[110px_1fr_130px]";

  return (
    <section className="rounded-2xl border border-line bg-surface">
      {/* Tên cột */}
      <div className={`hidden gap-5 px-5 py-3 text-[13px] text-muted xl:grid ${columns}`}>
        <span>Phòng</span>
        {kinds.map((kind) => (
          <div key={kind} className="grid grid-cols-3 gap-2">
            <span>{meterLabels[kind].name} cũ</span>
            <span>{meterLabels[kind].name} mới</span>
            <span>{meterLabels[kind].unit}</span>
          </div>
        ))}
        <span className="text-right">Tạm tính</span>
      </div>

      {/* Các phòng */}
      {rooms.map((room) => (
        <div
          key={room.roomId}
          className={`grid gap-3 border-line px-4 py-3.5 not-[:nth-child(2)]:border-t xl:gap-5 xl:border-t xl:px-5 ${columns}`}
        >
          <div className="min-w-0">
            <div className="text-[15px] font-bold">{room.roomCode}</div>
            <div className="truncate text-[13px] text-muted">{room.tenantName ?? "Đã trả phòng"}</div>
            {room.locked && <div className="text-xs text-warn">Đã phát hành hóa đơn</div>}
          </div>
          {kinds.map((kind) => {
            const key = meterKey(room.roomId, kind);
            return (
              <MeterInput
                key={kind}
                roomCode={room.roomCode}
                kind={kind}
                meter={meterOf(room, kind)}
                draft={drafts[key]}
                locked={room.locked}
                onChange={(draft) => onChange(key, draft)}
                onReplace={() => onReplace(room, kind)}
              />
            );
          })}

          {/* Tiền tạm tính */}
          <div className="flex items-center justify-between gap-2 xl:block xl:text-right">
            <span className="text-[13px] font-semibold xl:hidden">Tạm tính</span>
            {kinds.some((kind) => isChanged(drafts[meterKey(room.roomId, kind)], saved[meterKey(room.roomId, kind)])) ? (
              <span className="text-[13px] text-muted">Lưu để tính lại</span>
            ) : room.bill ? (
              <button type="button" onClick={() => onShowBill(room)} className="text-[15px] font-bold text-primary-ink">
                {formatMoney(room.bill.total)}
              </button>
            ) : (
              <span className="text-muted">–</span>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
