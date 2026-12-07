"use client";

import { useState } from "react";
import { Field } from "@/components/ui/form";
import { Button } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { meterLabels, type MeterKind } from "@/lib/readings";
import type { MeterDraft } from "./draft";

/** Hộp thoại khai báo thay đồng hồ. Chỉ ghi vào bảng nháp, chưa lưu lên máy chủ. */
export function MeterReplaceForm({
  roomCode,
  kind,
  draft,
  onApply,
  onClose,
}: {
  roomCode: string;
  kind: MeterKind;
  draft: MeterDraft;
  onApply: (draft: MeterDraft) => void;
  onClose: () => void;
}) {
  // ---- State ----
  const [oldFinal, setOldFinal] = useState(draft.replacement?.oldFinal ?? "");
  const [newStart, setNewStart] = useState(draft.replacement?.newStart ?? "0");
  const [current, setCurrent] = useState(draft.current);
  const [note, setNote] = useState(draft.replacement?.note ?? "");
  const name = meterLabels[kind].name.toLowerCase();

  // ---- Xử lý sự kiện ----
  function submit(e: React.FormEvent) {
    e.preventDefault();
    onApply({ ...draft, current, replacement: { oldFinal, newStart, note } });
  }

  return (
    <Modal title={`Thay đồng hồ ${name}, phòng ${roomCode}`} onClose={onClose}>
      <p className="text-sm text-muted">
        Số dùng trong kỳ = phần chạy trên đồng hồ cũ cộng phần chạy trên đồng hồ mới.
        {draft.previous && ` Số cũ đầu kỳ: ${draft.previous}.`}
      </p>
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        {/* Ba con số */}
        <div className="flex flex-wrap gap-3">
          <Field label="Số cuối đồng hồ cũ" inputMode="decimal" required value={oldFinal} onChange={(e) => setOldFinal(e.target.value)} />
          <Field label="Số đầu đồng hồ mới" inputMode="decimal" required value={newStart} onChange={(e) => setNewStart(e.target.value)} />
          <Field label="Số hiện tại đồng hồ mới" inputMode="decimal" required value={current} onChange={(e) => setCurrent(e.target.value)} />
        </div>
        <Field label="Ghi chú" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />

        {/* Nút */}
        <ModalActions
          loading={false}
          submitLabel="Áp dụng"
          onCancel={onClose}
          extra={
            draft.replacement && (
              <Button variant="danger" onClick={() => onApply({ ...draft, replacement: null })}>
                Bỏ thay đồng hồ
              </Button>
            )
          }
        />
      </form>
    </Modal>
  );
}
