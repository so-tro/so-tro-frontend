import { AlertIcon, CheckIcon } from "@/components/ui/form";
import { formatMoney, formatNumber } from "@/lib/format";
import { PhoneFrame } from "./PhoneFrame";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Dữ liệu mẫu màn chốt số ----

type DemoReading = { room: string; previous: number; current: number | null; warning?: string };

const readings: DemoReading[] = [
  { room: "101", previous: 1_240, current: 1_360 },
  { room: "102", previous: 986, current: 1_071 },
  { room: "103", previous: 2_110, current: 2_498, warning: "Cao bất thường so với trung bình" },
  { room: "104", previous: 1_502, current: 1_495, warning: "Nhỏ hơn số cũ" },
  { room: "105", previous: 760, current: null },
];
const pricePerKwh = 3_500;

const points = [
  { title: "Số cũ tự điền", text: "Lấy từ số mới của tháng trước, bạn chỉ nhập số mới." },
  { title: "Enter sang phòng kế", text: "Đi từng phòng, gõ số, bấm Enter. Không phải chạm màn hình để chuyển ô." },
  { title: "Cảnh báo ngay khi gõ", text: "Số nhỏ hơn số cũ, hay dùng vượt hẳn trung bình các tháng trước, đều được tô màu." },
  { title: "Thay đồng hồ không rối", text: "Khai số cuối đồng hồ cũ và số đầu đồng hồ mới, tiền vẫn tính đúng." },
];

/** Khối giới thiệu màn chốt số điện nước trên điện thoại. */
export function ReadingShowcase() {
  const done = readings.filter((reading) => reading.current !== null).length;

  return (
    <LandingSection id="ghi-so">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* Khung điện thoại: màn chốt số */}
        <div className="order-2 lg:order-1">
          <PhoneFrame>
            {/* Đầu màn hình và tiến độ */}
            <div>
              <div className="text-xs text-muted">Chốt số tháng 12 · Tầng 1</div>
              <div className="mt-0.5 flex items-center justify-between">
                <span className="text-lg font-bold">Điện</span>
                <span className="text-xs font-semibold text-primary-ink">
                  {done} / {readings.length} phòng
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-soft">
                <div className="h-full bg-primary" style={{ width: `${(done / readings.length) * 100}%` }} />
              </div>
            </div>

            {/* Từng phòng */}
            <div className="flex flex-col gap-2">
              {readings.map((reading) => {
                const used = reading.current === null ? null : reading.current - reading.previous;
                const active = reading.current === null;
                return (
                  <div
                    key={reading.room}
                    className={`rounded-xl border bg-surface p-2.5 ${
                      active ? "border-primary ring-2 ring-primary/20" : reading.warning ? "border-warn/40" : "border-line"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-9 font-bold">{reading.room}</span>
                      <span className="flex-1 text-xs text-muted">{formatNumber(reading.previous)} →</span>
                      <span
                        className={`w-16 rounded-md border px-2 py-1 text-right font-semibold ${
                          active ? "border-primary text-muted" : "border-line"
                        }`}
                      >
                        {reading.current === null ? "|" : formatNumber(reading.current)}
                      </span>
                    </div>
                    {used !== null && (
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
                        {reading.warning ? (
                          <span className="flex items-center gap-1 font-semibold text-warn">
                            <AlertIcon className="h-3.5 w-3.5" />
                            {reading.warning}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-ok">
                            <CheckIcon className="h-3.5 w-3.5" />
                            {used} kWh
                          </span>
                        )}
                        {used >= 0 && <span className="text-muted">{formatMoney(used * pricePerKwh)}</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </PhoneFrame>
        </div>

        {/* Lời giới thiệu */}
        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <SectionHeading
            eyebrow="Ghi số tại phòng"
            title="Cầm điện thoại đi một vòng là xong"
            description="Màn chốt số làm cho việc đi từng phòng: ô nhập liền nhau, tiền tạm tính hiện ngay dưới mỗi phòng."
          />
          <dl className="grid gap-5 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point.title} className="flex flex-col gap-1.5 border-l-2 border-primary pl-4">
                <dt className="font-semibold">{point.title}</dt>
                <dd className="text-sm leading-relaxed text-muted">{point.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </LandingSection>
  );
}
