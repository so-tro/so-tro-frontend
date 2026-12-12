import { NavIcon } from "@/components/layout/NavIcon";
import { Reveal } from "./Reveal";
import { LandingSection, SectionHeading } from "./SectionHeading";

const items = [
  {
    title: "Không ai sửa đè số liệu",
    text: "Kỳ đã phát hành được khóa. Muốn đổi thì thêm khoản điều chỉnh hoặc hủy hóa đơn, mọi thay đổi đều để lại dấu vết.",
    icon: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 018 0v4" />
      </>
    ),
  },
  {
    title: "Thu tiền có lịch sử đầy đủ",
    text: "Lần thu tiền bị hủy vẫn nằm trong lịch sử, được gạch ngang chứ không biến mất. Sổ sách luôn khớp với thực tế.",
    icon: (
      <>
        <path d="M12 8v4l3 2" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  },
  {
    title: "Giá cũ nằm yên trong hóa đơn cũ",
    text: "Đơn giá được chụp lại vào từng hóa đơn. Tháng sau đổi giá điện nước, hóa đơn các tháng trước không đổi một đồng.",
    icon: (
      <>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 13h7M9 17h5" />
      </>
    ),
  },
  {
    title: "Dữ liệu nhà nào của nhà đó",
    text: "Mỗi chủ trọ chỉ thấy dữ liệu của mình. Link hóa đơn dùng mã ngẫu nhiên 128 bit, mật khẩu được mã hóa một chiều.",
    icon: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  },
];

/** Khối minh bạch và an toàn: những điều giúp chủ trọ và khách tin con số. */
export function Trust() {
  return (
    <LandingSection id="an-toan" className="bg-surface">
      <SectionHeading
        eyebrow="Minh bạch và an toàn"
        title="Con số mà cả chủ lẫn khách cùng tin"
        description="Tiền nong mà cãi nhau thì mất lòng. Sổ Trọ giữ cho mỗi con số có nguồn gốc rõ ràng."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={(index % 2) * 100}>
            <article className="flex h-full gap-5 rounded-3xl border border-line bg-page p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ok-soft text-ok">
                <NavIcon>{item.icon}</NavIcon>
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-[17px] font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  );
}
