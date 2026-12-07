"use client";

import { useState } from "react";
import { Notice } from "@/components/ui/form";
import { Button, PageHeader } from "@/components/ui/layout";
import { useSubmit } from "@/components/ui/useSubmit";
import { saveReadings, type MeterKind, type ReadingRoom, type ReadingSheet } from "@/lib/readings";
import { evaluate, isChanged, kindsOf, meterKey, meterOf, toDrafts, toInput, type MeterDraft } from "./draft";
import { MeterReplaceForm } from "./MeterReplaceForm";
import { ReadingProgress } from "./ReadingProgress";
import { ReadingTable } from "./ReadingTable";

/** Bảng chốt số của một kỳ: giữ số đang nhập và lưu một lần. */
export function ReadingForm({
  propertyId,
  month,
  sheet,
  subtitle,
  monthPicker,
  onSaved,
  onDirtyChange,
}: {
  propertyId: string;
  month: string;
  sheet: ReadingSheet;
  subtitle: string;
  monthPicker: React.ReactNode;
  onSaved: (sheet: ReadingSheet) => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  // ---- State ----
  const [saved, setSaved] = useState(() => toDrafts(sheet));
  const [drafts, setDrafts] = useState(saved);
  const [replacing, setReplacing] = useState<{ room: ReadingRoom; kind: MeterKind } | null>(null);
  const [success, setSuccess] = useState(false);
  const { loading, error, run } = useSubmit();

  // ---- Số liệu suy ra từ bảng nháp ----
  const kinds = kindsOf(sheet);
  const meters = sheet.rooms.flatMap((room) =>
    kinds.map((kind) => {
      const key = meterKey(room.roomId, kind);
      return { room, kind, key, ...evaluate(drafts[key], meterOf(room, kind)) };
    }),
  );
  const changed = meters.filter((m) => isChanged(drafts[m.key], saved[m.key]) && drafts[m.key].current.trim());
  const invalid = meters.filter((m) => m.error);
  const done = sheet.rooms.filter((room) =>
    meters.filter((m) => m.room === room).every((m) => m.consumption !== null),
  ).length;

  // ---- Xử lý sự kiện ----
  function change(key: string, draft: MeterDraft) {
    const next = { ...drafts, [key]: draft };
    setDrafts(next);
    setSuccess(false);
    onDirtyChange(Object.keys(next).some((k) => isChanged(next[k], saved[k])));
  }

  function save() {
    setSuccess(false);
    run(async () => {
      const result = await saveReadings(
        propertyId,
        month,
        changed.map((m) => toInput(m.room.roomId, m.kind, drafts[m.key])),
      );
      const next = toDrafts(result);
      setSaved(next);
      setDrafts(next);
      setSuccess(true);
      onDirtyChange(false);
      onSaved(result);
    });
  }

  return (
    <>
      {/* Tiêu đề, chọn kỳ và nút lưu */}
      <PageHeader title="Chốt số điện nước" subtitle={subtitle}>
        {monthPicker}
        <Button variant="primary" onClick={save} disabled={loading || changed.length === 0 || invalid.length > 0}>
          {loading ? "Đang lưu…" : "Lưu số đã nhập"}
        </Button>
      </PageHeader>

      {/* Kết quả lưu */}
      {error && <Notice tone="error">{error.message}</Notice>}
      {success && <Notice tone="success">Đã lưu số kỳ này.</Notice>}

      <ReadingProgress done={done} total={sheet.rooms.length} high={meters.filter((m) => m.high).length} />

      <ReadingTable
        rooms={sheet.rooms}
        kinds={kinds}
        drafts={drafts}
        onChange={change}
        onReplace={(room, kind) => setReplacing({ room, kind })}
      />
      <p className="text-[13px] text-muted">Nhấn Enter để chuyển sang phòng kế tiếp. Có thể lưu khi mới nhập một phần.</p>

      {/* Thay đồng hồ */}
      {replacing && (
        <MeterReplaceForm
          roomCode={replacing.room.roomCode}
          kind={replacing.kind}
          draft={drafts[meterKey(replacing.room.roomId, replacing.kind)]}
          onClose={() => setReplacing(null)}
          onApply={(draft) => {
            change(meterKey(replacing.room.roomId, replacing.kind), draft);
            setReplacing(null);
          }}
        />
      )}
    </>
  );
}
