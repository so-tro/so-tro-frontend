"use client";

import { useEffect, useId, useRef } from "react";
import { SubmitButton } from "./form";
import { Button } from "./layout";

/** Hộp thoại giữa màn hình, dùng cho form thêm, sửa. Bấm Esc để đóng. */
export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // showModal: khóa phần nền và giữ con trỏ bàn phím trong hộp thoại.
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      data-app
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(600px,calc(100%-2rem))] rounded-[20px] border border-line bg-surface p-5 text-ink backdrop:bg-slate-900/45 sm:p-6"
    >
      {/* Tiêu đề */}
      <h2 id={titleId} className="text-xl font-bold">
        {title}
      </h2>

      {/* Nội dung */}
      <div className="mt-4 flex flex-col gap-3.5">{children}</div>
    </dialog>
  );
}

/** Hàng nút cuối form trong hộp thoại. `extra` nằm bên trái, ví dụ nút xóa. */
export function ModalActions({
  loading,
  submitLabel,
  onCancel,
  extra,
}: {
  loading: boolean;
  submitLabel: string;
  onCancel: () => void;
  extra?: React.ReactNode;
}) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
      {extra}
      <div className="ml-auto flex gap-2.5">
        <Button onClick={onCancel}>Hủy</Button>
        <SubmitButton loading={loading} compact>
          {submitLabel}
        </SubmitButton>
      </div>
    </div>
  );
}
