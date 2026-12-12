import { CheckIcon } from "@/components/ui/form";
import { Reveal } from "./Reveal";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Các giai đoạn, lấy theo lộ trình trong spec ----

const phases = [
  {
    label: "Đã có",
    tone: "bg-ok-soft text-ok",
    items: [
      "Nhà, phòng, khách thuê",
      "Chốt số điện nước",
      "Giá phẳng và bậc thang EVN",
      "Hóa đơn kèm VietQR",
      "Thu một phần, công nợ",
      "Trả phòng, tất toán cọc",
      "Báo cáo theo tháng",
    ],
  },
  {
    label: "Tiếp theo",
    tone: "bg-primary-soft text-primary-ink",
    items: [
      "Tự gạch nợ khi khách chuyển khoản",
      "Nhắc nợ tự động qua Zalo",
      "Báo cáo tự động gửi chủ trọ",
      "Chia tiền theo công-tơ tổng",
      "Sổ thu chi, lãi lỗ theo tháng",
    ],
  },
  {
    label: "Về sau",
    tone: "bg-page text-muted",
    items: ["Hợp đồng thuê, nhắc gia hạn", "Chụp ảnh đồng hồ khi ghi số", "Khách báo hỏng hóc qua link", "Ứng dụng điện thoại"],
  },
];

/** Lộ trình sản phẩm: đã làm, sắp làm, làm sau. */
export function Roadmap() {
  return (
    <LandingSection id="lo-trinh">
      <SectionHeading
        center
        eyebrow="Lộ trình"
        title="Đang lớn lên từng tháng"
        description="Những gì đã dùng được hôm nay, và những gì sẽ có tiếp theo."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {phases.map((phase, index) => (
          <Reveal key={phase.label} delay={index * 120}>
            <div className="flex h-full flex-col gap-4 rounded-3xl border border-line bg-surface p-6">
              <span className={`w-fit rounded-full px-3 py-1 text-[13px] font-semibold ${phase.tone}`}>{phase.label}</span>
              <ul className="flex flex-col gap-2.5">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px]">
                    {index === 0 ? (
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                    ) : (
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/50" />
                    )}
                    <span className={index === 0 ? "" : "text-muted"}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  );
}
