"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { useSubmit } from "@/components/ui/useSubmit";

/** Hộp thoại khóa tài khoản, bắt buộc ghi lý do để lưu vào nhật ký. */
export function LockOwnerForm({
  name,
  onClose,
  onSubmit,
}: {
  name: string;
  onClose: () => void;
  onSubmit: (reason: string) => Promise<void>;
}) {
  const [reason, setReason] = useState("");
  const { loading, error, run } = useSubmit();

  return (
    <Modal title="Khóa tài khoản" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(() => onSubmit(reason));
        }}
        className="flex flex-col gap-3.5"
      >
        <p className="text-sm text-muted">
          {name} sẽ bị đăng xuất và không đăng nhập lại được cho đến khi mở khóa. Dữ liệu được giữ nguyên.
        </p>
        {error && <Notice tone="error">{error.message}</Notice>}
        <Field label="Lý do khóa" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={500} required />
        <ModalActions loading={loading} submitLabel="Khóa tài khoản" onCancel={onClose} />
      </form>
    </Modal>
  );
}
