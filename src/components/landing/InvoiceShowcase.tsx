import { CheckIcon } from "@/components/ui/form";
import { formatMoney } from "@/lib/format";
import { PhoneFrame } from "./PhoneFrame";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Hóa đơn mẫu ----

const lines = [
  { name: "Tiền phòng", detail: "Tháng 12/2026", amount: 2_000_000 },
  { name: "Điện", detail: "1.240 → 1.360 · 120 kWh × 3.500đ", amount: 420_000 },
  { name: "Nước", detail: "4 người × 25.000đ", amount: 100_000 },
  { name: "Wifi, rác", detail: "Theo phòng", amount: 120_000 },
];
const total = lines.reduce((sum, line) => sum + line.amount, 0);

const points = [
  "Khách mở link, không cần tải app hay tạo tài khoản",
  "Ghi rõ số cũ, số mới, đơn giá từng khoản",
  "Mã QR luôn đúng số tiền còn phải trả",
  "In ra giấy A4 ngay từ trang hóa đơn",
];

/** Ô vuông giống mã QR, chỉ để trang trí. Vẽ theo công thức cố định để lần nào cũng giống nhau. */
function FakeQr() {
  const size = 21;
  const finder = (x: number, y: number) =>
    [0, size - 7].some((ox) => [0, size - 7].some((oy) => !(ox && oy) && x >= ox && x < ox + 7 && y >= oy && y < oy + 7));
  const ring = (x: number, y: number) => {
    const local = (v: number) => (v >= size - 7 ? v - (size - 7) : v);
    const [lx, ly] = [local(x), local(y)];
    return lx === 0 || ly === 0 || lx === 6 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4);
  };

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-28 w-28 rounded-lg bg-white p-1.5" aria-hidden="true">
      {Array.from({ length: size * size }, (_, i) => {
        const [x, y] = [i % size, Math.floor(i / size)];
        const on = finder(x, y) ? ring(x, y) : (x * 7 + y * 13 + x * y) % 5 < 2;
        return on ? <rect key={i} x={x} y={y} width="1" height="1" fill="#0f172a" /> : null;
      })}
    </svg>
  );
}

/** Khối giới thiệu hóa đơn khách thuê nhận được, kèm khung điện thoại minh họa. */
export function InvoiceShowcase() {
  return (
    <LandingSection id="hoa-don">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* Lời giới thiệu */}
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Hóa đơn cho khách thuê"
            title="Một link gửi Zalo, khách quét là trả"
            description="Không còn cảnh khách hỏi lại tiền điện sao cao vậy, hay chuyển thiếu vài chục nghìn. Mọi con số đều nằm sẵn trên hóa đơn."
          />
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Khung điện thoại với hóa đơn mẫu */}
        <PhoneFrame>
          {/* Đầu hóa đơn */}
          <div className="text-center">
            <div className="text-xs text-muted">Nhà trọ Hoa Sen</div>
            <div className="text-lg font-bold">Phòng 103 · Tháng 12</div>
            <span className="mt-1 inline-block rounded-full bg-warn-soft px-2.5 py-0.5 text-xs font-semibold text-warn">
              Chờ thanh toán
            </span>
          </div>

          {/* Các dòng tiền */}
          <div className="rounded-2xl border border-line bg-surface p-3.5">
            {lines.map((line) => (
              <div key={line.name} className="flex justify-between gap-3 border-b border-line py-2 text-sm last:border-0">
                <div className="min-w-0">
                  <div className="font-semibold">{line.name}</div>
                  <div className="truncate text-[11px] text-muted">{line.detail}</div>
                </div>
                <div className="shrink-0 font-semibold">{formatMoney(line.amount)}</div>
              </div>
            ))}
            <div className="mt-1 flex justify-between pt-2 text-base font-bold">
              <span>Tổng cộng</span>
              <span className="text-primary">{formatMoney(total)}</span>
            </div>
          </div>

          {/* Mã QR */}
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface p-4">
            <FakeQr />
            <div className="text-xs text-muted">Nội dung chuyển khoản</div>
            <div className="font-mono text-sm font-bold tracking-wider">HS1226P103</div>
          </div>
        </PhoneFrame>
      </div>
    </LandingSection>
  );
}
