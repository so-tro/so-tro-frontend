import { CheckIcon } from "@/components/ui/form";
import { formatMoney } from "@/lib/format";

// ---- Dữ liệu mẫu cho ảnh minh họa ----

type DemoRoom = { code: string; status: "paid" | "owing" | "empty" };

const floors: { floor: number; rooms: DemoRoom[] }[] = [
  {
    floor: 1,
    rooms: [
      { code: "101", status: "paid" },
      { code: "102", status: "paid" },
      { code: "103", status: "owing" },
      { code: "104", status: "paid" },
    ],
  },
  {
    floor: 2,
    rooms: [
      { code: "201", status: "paid" },
      { code: "202", status: "empty" },
      { code: "203", status: "paid" },
      { code: "204", status: "owing" },
    ],
  },
];

const roomStyle: Record<DemoRoom["status"], [string, string]> = {
  paid: ["Đã thu", "border-transparent bg-ok-soft text-ok"],
  owing: ["Còn nợ", "border-transparent bg-warn-soft text-warn"],
  empty: ["Trống", "border-dashed border-line text-muted"],
};

const due = 38_600_000;
const collected = 29_920_000;

/** Ảnh minh họa màn Tổng quan, dựng bằng HTML để giống ứng dụng thật và đổi được theo giao diện tối. */
export function HeroPreview() {
  const percent = Math.round((collected / due) * 100);

  return (
    <div className="relative mx-auto w-full max-w-xl lg:mx-0" aria-hidden="true">
      {/* Khung cửa sổ ứng dụng */}
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-primary/10">
        {/* Thanh tiêu đề cửa sổ */}
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-warn/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-ok/50" />
          <span className="ml-3 truncate rounded-md bg-page px-3 py-1 text-[11px] text-muted">Sổ Trọ · Tổng quan</span>
        </div>

        <div className="flex flex-col gap-4 bg-page p-4 sm:p-5">
          {/* Tiêu đề trang */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-base font-bold">Tổng quan</div>
              <div className="text-xs text-muted">Nhà trọ Hoa Sen · 7 / 8 phòng đang thuê</div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-semibold">Tháng 12</span>
          </div>

          {/* Số tiền tháng này */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              ["Phải thu", formatMoney(due), "text-ink"],
              ["Đã thu", formatMoney(collected), "text-ok"],
              ["Còn nợ", formatMoney(due - collected), "text-warn"],
            ].map(([label, value, tone]) => (
              <div key={label} className="min-w-0 rounded-xl border border-line bg-surface p-2 sm:p-2.5">
                <div className="text-[11px] text-muted">{label}</div>
                <div className={`whitespace-nowrap text-[11px] font-bold sm:text-sm ${tone}`}>{value}</div>
              </div>
            ))}
          </div>

          {/* Thanh tiến độ thu tiền */}
          <div className="rounded-xl border border-line bg-surface p-3">
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-muted">Tiến độ thu tháng 12</span>
              <span className="font-semibold">{percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-primary-soft">
              <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
            </div>
          </div>

          {/* Sơ đồ phòng */}
          <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-3">
            {floors.map(({ floor, rooms }) => (
              <div key={floor}>
                <div className="mb-1.5 text-[11px] font-semibold text-muted">Tầng {floor}</div>
                <div className="grid grid-cols-4 gap-2">
                  {rooms.map((room) => {
                    const [label, style] = roomStyle[room.status];
                    return (
                      <div key={room.code} className={`rounded-lg border-2 px-2 py-1.5 ${style}`}>
                        <div className="text-sm font-bold">{room.code}</div>
                        <div className="text-[10px]">{label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Thẻ nổi: vừa nhận tiền */}
      <div className="absolute -bottom-6 -left-2 flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-3 text-[13px] shadow-xl sm:-left-8">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
          <CheckIcon />
        </span>
        <div>
          <b>Phòng 203 đã trả {formatMoney(2_450_000)}</b>
          <div className="text-xs text-muted">Quét QR lúc 09:12</div>
        </div>
      </div>

      {/* Thẻ nổi: hóa đơn đã gửi */}
      <div className="absolute -right-2 -top-5 hidden rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-[13px] shadow-xl sm:block md:-right-6">
        <div className="text-xs text-muted">Phát hành cả tòa</div>
        <div className="font-bold">7 hóa đơn · 1 lần bấm</div>
      </div>
    </div>
  );
}
