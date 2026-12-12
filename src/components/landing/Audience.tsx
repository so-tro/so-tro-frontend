import { NavIcon } from "@/components/layout/NavIcon";
import { Reveal } from "./Reveal";
import { LandingSection, SectionHeading } from "./SectionHeading";

const groups = [
  {
    title: "Chủ trọ vài phòng",
    size: "3 – 10 phòng",
    text: "Tự ghi số, tự thu tiền. Bỏ cuốn sổ và máy tính, tiền điện nước tự tính ngay khi nhập số.",
    icon: <path d="M4 11l8-6 8 6v9H4zM10 20v-5h4v5" />,
  },
  {
    title: "Dãy trọ nhiều tầng",
    size: "10 – 60 phòng",
    text: "Tạo phòng hàng loạt theo tầng, nhập số liền tay bằng phím Enter, phát hành cả tòa trong một lần.",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="1.5" />
        <path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01" />
      </>
    ),
  },
  {
    title: "Nhiều nhà, nhiều nơi",
    size: "2 nhà trở lên",
    text: "Mỗi nhà có giá và tài khoản nhận tiền riêng. Báo cáo tách theo nhà, chép tóm tắt gửi người quản lý.",
    icon: (
      <>
        <path d="M2 20h20M4 20V10l5-4 5 4v10" />
        <path d="M14 20v-7l4-3 4 3v7" />
      </>
    ),
  },
];

/** Ba nhóm chủ trọ mà Sổ Trọ hướng tới. */
export function Audience() {
  return (
    <LandingSection id="danh-cho-ai">
      <SectionHeading
        center
        eyebrow="Dành cho ai"
        title="Nhà nhỏ hay dãy lớn đều vừa"
        description="Sổ Trọ không bắt bạn học một phần mềm to. Có bao nhiêu phòng thì dùng bấy nhiêu."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 100}>
            <article className="flex h-full flex-col gap-4 rounded-3xl border border-line bg-surface p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <NavIcon>{group.icon}</NavIcon>
                </span>
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-ink">
                  {group.size}
                </span>
              </div>
              <h3 className="text-xl font-bold">{group.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{group.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  );
}
