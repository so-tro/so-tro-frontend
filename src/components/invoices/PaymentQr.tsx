import Image from "next/image";
import { InfoRow } from "@/components/ui/layout";
import type { PaymentInfo } from "@/lib/invoices";

/** Mã VietQR và thông tin chuyển khoản thủ công. */
export function PaymentQr({ payment }: { payment: PaymentInfo }) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Ảnh QR do vietqr.io trả về; unoptimized để trình duyệt tải thẳng từ đó */}
      <Image
        src={payment.qrImageUrl}
        alt="Mã QR chuyển khoản"
        width={270}
        height={320}
        unoptimized
        className="h-auto w-full max-w-[270px] rounded-xl bg-white"
      />
      <p className="text-center text-[13px] text-muted">Quét bằng app ngân hàng, đã có sẵn số tiền và nội dung.</p>
      <dl className="w-full">
        <InfoRow label="Ngân hàng" value={payment.bankName} />
        <InfoRow label="Số tài khoản" value={payment.accountNumber} />
        <InfoRow label="Chủ tài khoản" value={payment.accountName} />
        <InfoRow label="Nội dung" value={payment.content} />
      </dl>
    </div>
  );
}
