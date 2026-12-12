import { Reveal } from "./Reveal";
import { LandingSection, SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Chốt số điện nước",
    text: "Bảng nhập nhanh cho cả tòa, bấm Enter sang phòng kế. Số cũ lấy từ tháng trước, số nhỏ hơn hay dùng cao bất thường đều được cảnh báo.",
  },
  {
    title: "Phát hành cả tòa",
    text: "Xem trước từng hóa đơn, rồi phát hành tất cả trong một lần bấm. Kỳ đã phát hành được khóa lại, không ai sửa đè số liệu.",
  },
  {
    title: "Khách quét QR trả tiền",
    text: "Mỗi phòng nhận một link hóa đơn kèm mã VietQR đúng số còn nợ. Bạn ghi nhận thu tiền, ai còn thiếu thì tự chuyển sang tháng sau.",
  },
];

/** Ba bước làm việc mỗi tháng. */
export function Steps() {
  return (
    <LandingSection id="cach-lam" className="bg-surface">
      <SectionHeading
        eyebrow="Cách làm"
        title="Ba bước mỗi tháng, xong trong một buổi sáng"
        description="Thiết lập nhà, phòng, giá điện nước một lần. Từ tháng sau chỉ còn lặp lại ba bước này."
      />

      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 120}>
              <div className="relative flex h-full flex-col gap-3 rounded-3xl border border-line bg-page p-6">
                {/* Số thứ tự */}
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </LandingSection>
  );
}
