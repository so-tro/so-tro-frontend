"use client";

import { useState } from "react";
import { meterKey, meterOf, type Drafts, type MeterDraft } from "@/components/readings/draft";
import { MeterInput } from "@/components/readings/MeterInput";
import { MeterReplaceForm } from "@/components/readings/MeterReplaceForm";
import { meterLabels, type MeterKind, type ReadingRoom } from "@/lib/readings";

/** Ô nhập số điện nước lúc khách đi, dùng lại ô nhập của màn chốt số. */
export function FinalReadings({
  row,
  kinds,
  drafts,
  onChange,
}: {
  row: ReadingRoom;
  kinds: MeterKind[];
  drafts: Drafts;
  onChange: (key: string, draft: MeterDraft) => void;
}) {
  /** Đồng hồ đang khai báo thay. */
  const [replacing, setReplacing] = useState<MeterKind | null>(null);

  return (
    <>
      {/* Từng đồng hồ */}
      {kinds.map((kind) => {
        const key = meterKey(row.roomId, kind);
        return (
          <div key={kind}>
            {/* Ô nhập tự ẩn tên ở màn rộng vì bảng chốt số có tiêu đề cột, nên ở đây tự ghi */}
            <div className="mb-1 hidden text-[13px] font-semibold xl:block">{meterLabels[kind].name}</div>
            <MeterInput
              roomCode={row.roomCode}
              kind={kind}
              meter={meterOf(row, kind)}
              draft={drafts[key]}
              locked={row.locked}
              onChange={(draft) => onChange(key, draft)}
              onReplace={() => setReplacing(kind)}
            />
          </div>
        );
      })}

      {/* Thay đồng hồ */}
      {replacing && (
        <MeterReplaceForm
          roomCode={row.roomCode}
          kind={replacing}
          draft={drafts[meterKey(row.roomId, replacing)]}
          onClose={() => setReplacing(null)}
          onApply={(draft) => {
            onChange(meterKey(row.roomId, replacing), draft);
            setReplacing(null);
          }}
        />
      )}
    </>
  );
}
