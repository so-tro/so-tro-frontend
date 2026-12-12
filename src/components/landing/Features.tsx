import { NavIcon } from "@/components/layout/NavIcon";
import { Reveal } from "./Reveal";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Nội dung ----

const features = [
  {
    title: "Sơ đồ phòng theo màu",
    text: "Phòng trống, đã thu, còn nợ hiện bằng màu theo từng tầng. Nhìn một lần là biết cả tòa.",
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    title: "Nhiều nhà, một tài khoản",
    text: "Mỗi nhà trọ có giá và tài khoản nhận tiền riêng. Chuyển nhà ngay trên đầu trang.",
    icon: (
      <>
        <path d="M3 21h18M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-5h6v5M9 11h.01M15 11h.01" />
      </>
    ),
  },
  {
    title: "Giá phẳng hoặc bậc thang EVN",
    text: "Tính tiền điện theo đơn giá cố định hoặc lũy tiến theo bậc. Đổi giá không làm sai hóa đơn cũ.",
    icon: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  },
  {
    title: "Mã VietQR đúng số còn nợ",
    text: "QR điền sẵn ngân hàng, số tiền, nội dung là mã hóa đơn. Thu một phần thì QR đổi theo số còn lại.",
    icon: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2" />
      </>
    ),
  },
  {
    title: "Thu một phần, nợ tự chuyển",
    text: "Ghi tiền mặt hay chuyển khoản, nhiều lần cho một hóa đơn. Phần còn thiếu tự vào hóa đơn tháng sau.",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M16 15h2" />
      </>
    ),
  },
  {
    title: "Trả phòng, tất toán cọc",
    text: "Chốt số cuối, trừ nợ vào tiền cọc, phần còn lại hoàn cho khách. Lịch sử thuê vẫn được giữ.",
    icon: (
      <>
        <path d="M14 3h5v18h-5M10 17l5-5-5-5M15 12H4" />
      </>
    ),
  },
  {
    title: "Hóa đơn xem online, in A4",
    text: "Khách mở link là xem được, không cần tài khoản. Cần giấy thì in thẳng từ trang hóa đơn.",
    icon: (
      <>
        <path d="M7 9V3h10v6" />
        <rect x="3" y="9" width="18" height="8" rx="2" />
        <path d="M7 14h10v7H7z" />
      </>
    ),
  },
  {
    title: "Báo cáo từng tháng",
    text: "Phải thu, đã thu, còn nợ theo tháng. Chép bản tóm tắt gửi người quản lý cùng chỉ một lần bấm.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  },
];

/** Lưới các tính năng đã có. */
export function Features() {
  return (
    <LandingSection id="tinh-nang" className="bg-surface">
      <SectionHeading
        eyebrow="Tính năng"
        title="Đủ cho việc thu tiền, không thừa thứ gì"
        description="Làm riêng cho chủ trọ có từ vài phòng đến vài chục phòng, không phải phần mềm khách sạn thu nhỏ."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={(index % 4) * 80}>
            <article
              className="flex h-full flex-col gap-3 rounded-3xl border border-line bg-page p-6 transition hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-primary-ink">
                <NavIcon>{feature.icon}</NavIcon>
              </span>
              <h3 className="text-[17px] font-bold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{feature.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  );
}
