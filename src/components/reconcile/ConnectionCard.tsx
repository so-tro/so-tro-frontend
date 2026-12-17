"use client";

import { useState } from "react";
import { Notice } from "@/components/ui/form";
import { Button, Card } from "@/components/ui/layout";
import { CopyField } from "@/components/ui/CopyField";
import { useSubmit } from "@/components/ui/useSubmit";
import {
  connectBankFeed,
  disconnectBankFeed,
  webhookUrl,
  type BankFeedConnection,
  type BankFeedStatus,
} from "@/lib/bankFeed";
import { formatDateTime } from "@/lib/format";

/** Khối "Kết nối ngân hàng": bật, tạo lại khóa, ngắt kết nối và hướng dẫn dán vào SePay. */
export function ConnectionCard({ status, onChanged }: { status: BankFeedStatus; onChanged: () => void }) {
  // ---- State ----
  /** Khóa vừa tạo, chỉ giữ trong trang này; tải lại trang là mất. */
  const [created, setCreated] = useState<BankFeedConnection | null>(null);
  const { loading, error, run } = useSubmit();

  // ---- Xử lý sự kiện ----
  function connect() {
    if (status.connected && !window.confirm("Khóa cũ sẽ ngừng dùng được, phải dán khóa mới vào SePay. Tiếp tục?")) return;
    run(async () => {
      setCreated(await connectBankFeed());
      onChanged();
    });
  }

  function disconnect() {
    if (!window.confirm("Ngắt kết nối thì giao dịch mới sẽ không được ghi nhận nữa. Tiếp tục?")) return;
    run(async () => {
      await disconnectBankFeed();
      setCreated(null);
      onChanged();
    });
  }

  return (
    <Card title="Kết nối ngân hàng (SePay)">
      {error && <Notice tone="error">{error.message}</Notice>}

      {/* Trạng thái */}
      {status.connected ? (
        <p className="text-sm">
          <span className="font-semibold text-ok">Đang bật.</span>{" "}
          <span className="text-muted">
            {status.lastReceivedAt
              ? `Giao dịch gần nhất: ${formatDateTime(status.lastReceivedAt)}.`
              : "Chưa nhận được giao dịch nào."}
          </span>
        </p>
      ) : (
        <p className="text-sm text-muted">
          Khi khách chuyển khoản đúng nội dung (mã hóa đơn), Sổ Trọ tự ghi thu tiền. SePay báo giao dịch về qua một địa
          chỉ riêng của bạn.
        </p>
      )}

      {/* Hướng dẫn dán vào SePay, chỉ hiện ngay sau khi tạo khóa */}
      {created && (
        <div className="flex flex-col gap-3.5 rounded-xl border border-line p-4">
          <Notice tone="warn">Khóa chỉ hiện một lần. Hãy sao chép ngay, mất thì phải tạo lại.</Notice>
          <ol className="list-decimal pl-5 text-sm text-muted">
            <li>Vào SePay, mở Tích hợp Webhooks, chọn Thêm webhook.</li>
            <li>Dán địa chỉ bên dưới vào ô Gọi đến URL.</li>
            <li>Kiểu chứng thực chọn API Key, dán khóa vào ô API Key.</li>
            <li>Sự kiện chọn Có tiền vào, kiểu nội dung JSON, rồi lưu.</li>
          </ol>
          <CopyField label="Địa chỉ webhook" value={webhookUrl(created.integrationId)} />
          <CopyField label="API Key" value={created.secret} />
          <p className="text-[13px] text-muted">
            Địa chỉ phải truy cập được từ internet (HTTPS). Chạy thử trên máy cá nhân cần dùng đường hầm như ngrok.
          </p>
        </div>
      )}

      {/* Nút */}
      <div className="flex flex-wrap gap-2.5">
        <Button variant={status.connected ? "outline" : "primary"} disabled={loading} onClick={connect}>
          {status.connected ? "Tạo lại khóa" : "Bật kết nối"}
        </Button>
        {status.connected && (
          <Button variant="danger" disabled={loading} onClick={disconnect}>
            Ngắt kết nối
          </Button>
        )}
      </div>
    </Card>
  );
}
