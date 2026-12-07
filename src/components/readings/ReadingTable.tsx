"use client";

import { meterLabels, type MeterKind, type ReadingRoom } from "@/lib/readings";
import { meterKey, meterOf, type Drafts, type MeterDraft } from "./draft";
import { MeterInput } from "./MeterInput";

/** Bảng nhập số: mỗi phòng một dòng trên màn rộng, một thẻ trên điện thoại. */
export function ReadingTable({
  rooms,
  kinds,
  drafts,
  onChange,
  onReplace,
}: {
  rooms: ReadingRoom[];
  kinds: MeterKind[];
  drafts: Drafts;
  onChange: (key: string, draft: MeterDraft) => void;
  onReplace: (room: ReadingRoom, kind: MeterKind) => void;
}) {
  const columns = kinds.length === 2 ? "md:grid-cols-[130px_1fr_1fr]" : "md:grid-cols-[130px_1fr]";

  return (
    <section className="rounded-2xl border border-line bg-surface">
      {/* Tên cột */}
      <div className={`hidden gap-5 px-5 py-3 text-[13px] text-muted md:grid ${columns}`}>
        <span>Phòng</span>
        {kinds.map((kind) => (
          <div key={kind} className="grid grid-cols-3 gap-2">
            <span>{meterLabels[kind].name} cũ</span>
            <span>{meterLabels[kind].name} mới</span>
            <span>{meterLabels[kind].unit}</span>
          </div>
        ))}
      </div>

      {/* Các phòng */}
      {rooms.map((room) => (
        <div
          key={room.roomId}
          className={`grid gap-3 border-line px-4 py-3.5 not-[:nth-child(2)]:border-t md:gap-5 md:border-t md:px-5 ${columns}`}
        >
          <div className="min-w-0">
            <div className="text-[15px] font-bold">{room.roomCode}</div>
            <div className="truncate text-[13px] text-muted">{room.tenantName ?? "Đã trả phòng"}</div>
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
                onChange={(draft) => onChange(key, draft)}
                onReplace={() => onReplace(room, kind)}
              />
            );
          })}
        </div>
      ))}
    </section>
  );
}
