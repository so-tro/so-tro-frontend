"use client";

import { useState } from "react";
import { Notice } from "@/components/ui/form";
import { Button, InfoRow } from "@/components/ui/layout";
import { Modal } from "@/components/ui/Modal";
import { useSubmit } from "@/components/ui/useSubmit";
import { formatMoney } from "@/lib/format";
import {
  buildMessage,
  logReminder,
  publicLink,
  smsUrl,
  zaloUrl,
  type Reminder,
  type ReminderChannel,
} from "@/lib/reminders";

/**
 * Hộp thoại soạn tin nhắc nợ. Zalo không cho gửi sẵn nội dung qua đường link, nên chép tin vào
 * clipboard rồi mở cuộc trò chuyện để chủ trọ dán và gửi.
 */
export function ReminderDialog({
  reminder,
  propertyName,
  onDone,
  onClose,
}: {
  reminder: Reminder;
  propertyName: string;
  /** Gọi sau khi đã ghi nhận một lần nhắc, để trang tải lại danh sách. */
  onDone: () => void;
  onClose: () => void;
}) {
  // ---- State ----
  const [message, setMessage] = useState(() =>
    buildMessage(reminder, propertyName, publicLink(reminder.publicToken)),
  );
  const [notice, setNotice] = useState<string | null>(null);
  const { loading, error, run } = useSubmit();

  // ---- Xử lý sự kiện ----
  /** Ghi nhận lần nhắc rồi mới mở kênh gửi; chép tin trước để chắc còn trong thao tác bấm của người dùng. */
  function send(channel: ReminderChannel) {
    run(async () => {
      if (channel !== "Sms") await navigator.clipboard.writeText(message).catch(() => undefined);
      await logReminder(reminder.invoiceId, channel, message);
      setNotice(
        channel === "Zalo"
          ? "Đã chép tin. Dán vào cuộc trò chuyện Zalo vừa mở rồi gửi."
          : channel === "Copy"
            ? "Đã chép tin và ghi nhận lần nhắc."
            : "Đã ghi nhận lần nhắc.",
      );
      if (channel === "Zalo") window.open(zaloUrl(reminder.phone!), "_blank", "noopener");
      if (channel === "Sms") window.location.href = smsUrl(reminder.phone!, message);
      onDone();
    });
  }

  return (
    <Modal title={`Nhắc nợ phòng ${reminder.roomCode}`} onClose={onClose}>
      {error && <Notice tone="error">{error.message}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}

      {/* Khách và số tiền */}
      <dl>
        <InfoRow label="Khách" value={reminder.tenantName} />
        <InfoRow label="Số điện thoại" value={reminder.phone ?? "Chưa có"} />
        <InfoRow label="Còn nợ" value={formatMoney(reminder.amount)} />
      </dl>

      {/* Nội dung, sửa được */}
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-muted">
        Nội dung tin
        <textarea
          rows={6}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-line bg-page px-3 py-3 text-[15px] font-normal text-ink outline-none focus:border-primary"
        />
      </label>

      {/* Kênh gửi */}
      <div className="flex flex-wrap gap-2.5 border-t border-line pt-4">
        <Button variant="primary" disabled={loading || !reminder.phone || !message.trim()} onClick={() => send("Zalo")}>
          Gửi qua Zalo
        </Button>
        <Button disabled={loading || !reminder.phone || !message.trim()} onClick={() => send("Sms")}>
          Gửi SMS
        </Button>
        <Button disabled={loading || !message.trim()} onClick={() => send("Copy")}>
          Chép nội dung
        </Button>
        <Button className="ml-auto" onClick={onClose}>
          Đóng
        </Button>
      </div>
      {!reminder.phone && (
        <p className="text-[13px] text-muted">Phòng này chưa có số điện thoại nên chưa gửi được Zalo hoặc SMS.</p>
      )}
    </Modal>
  );
}
