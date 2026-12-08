"use client";

import Link from "next/link";
import { useState } from "react";
import { Notice } from "@/components/ui/form";
import { Button, PageHeader } from "@/components/ui/layout";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatMoney } from "@/lib/format";
import { saveReadings, type MeterKind, type ReadingRoom, type ReadingSheet } from "@/lib/readings";
import { BillDialog } from "./BillDialog";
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
  const [billRoom, setBillRoom] = useState<ReadingRoom | null>(null);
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
  const billed = sheet.rooms.flatMap((room) => (room.bill ? [room.bill.total] : []));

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
      {sheet.billingNotice && (
        <Notice tone="warn">
          {sheet.billingNotice}{" "}
          <Link href="/pricing" className="font-semibold underline">
            Cấu hình giá
          </Link>
        </Notice>
      )}

      <ReadingProgress done={done} total={sheet.rooms.length} high={meters.filter((m) => m.high).length} />

      <ReadingTable
        rooms={sheet.rooms}
        kinds={kinds}
        drafts={drafts}
        saved={saved}
        onChange={change}
        onShowBill={setBillRoom}
        onReplace={(room, kind) => setReplacing({ room, kind })}
      />
      <div className="flex flex-wrap justify-between gap-2 text-[13px] text-muted">
        <p>Nhấn Enter để chuyển sang phòng kế tiếp. Có thể lưu khi mới nhập một phần.</p>
        {billed.length > 0 && (
          <p className="font-semibold text-ink">
            Tạm tính {billed.length} phòng: {formatMoney(billed.reduce((sum, total) => sum + total, 0))}
          </p>
        )}
      </div>

      {/* Chi tiết tiền */}
      {billRoom?.bill && (
        <BillDialog roomCode={billRoom.roomCode} bill={billRoom.bill} onClose={() => setBillRoom(null)} />
      )}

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
