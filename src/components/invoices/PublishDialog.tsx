"use client";

import { Notice } from "@/components/ui/form";
import { InfoRow } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatDate, formatMoney } from "@/lib/format";

/** Hộp thoại xác nhận phát hành, vì phát hành xong thì hóa đơn bị khóa. */
export function PublishDialog({
  count,
  total,
  dueDate,
  hasBankAccount,
  onConfirm,
  onClose,
}: {
  count: number;
  total: number;
  dueDate: string | null;
  hasBankAccount: boolean;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}) {
  const { loading, error, run } = useSubmit();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    run(onConfirm);
  }

  return (
    <Modal title={`Phát hành ${count} hóa đơn`} onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}
      <dl>
        <InfoRow label="Tổng phải thu" value={formatMoney(total)} />
        {dueDate && <InfoRow label="Hạn thanh toán" value={formatDate(dueDate)} />}
      </dl>
      {!hasBankAccount && (
        <Notice tone="warn">Nhà chưa chọn tài khoản nhận tiền nên hóa đơn sẽ không có mã QR.</Notice>
      )}
      <p className="text-[13px] text-muted">
        Sau khi phát hành, hóa đơn và số điện nước của kỳ bị khóa. Muốn sửa phải hủy rồi lập lại.
      </p>
      <form onSubmit={submit}>
        <ModalActions loading={loading} submitLabel="Phát hành" onCancel={onClose} />
      </form>
    </Modal>
  );
}
