"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { useSubmit } from "@/components/ui/useSubmit";

/** Hộp thoại hủy hóa đơn đã phát hành, bắt buộc ghi lý do. */
export function VoidForm({
  onSubmit,
  onClose,
}: {
  onSubmit: (reason: string) => Promise<void>;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const { loading, error, run } = useSubmit();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    run(() => onSubmit(reason));
  }

  return (
    <Modal title="Hủy hóa đơn" onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}
      <p className="text-sm text-muted">
        Hóa đơn được giữ làm lịch sử, link của khách sẽ báo đã hủy. Sau đó bạn sửa số và lập hóa đơn mới.
      </p>
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        <Field label="Lý do" required maxLength={200} value={reason} onChange={(e) => setReason(e.target.value)} />
        <ModalActions loading={loading} submitLabel="Hủy hóa đơn" onCancel={onClose} />
      </form>
    </Modal>
  );
}
