import Link from "next/link";
import { CheckIcon } from "@/components/ui/form";
import { LinkButton } from "@/components/ui/layout";
import { Logo } from "@/components/ui/Logo";

// ---- Nội dung chân trang ----

const highlights = ["Không cần cài app", "Chạy trên điện thoại", "Biểu giá EVN 5 bậc mới"];

const columns = [
  {
    title: "Sản phẩm",
    links: [
      { href: "#tinh-nang", label: "Tính năng" },
      { href: "#cach-lam", label: "Cách làm" },
      { href: "#ghi-so", label: "Ghi số tại phòng" },
      { href: "#hoa-don", label: "Hóa đơn cho khách" },
      { href: "#gia-dien", label: "Tính thử tiền điện" },
    ],
  },
  {
    title: "Dành cho",
    links: [
      { href: "#danh-cho-ai", label: "Chủ trọ vài phòng" },
      { href: "#danh-cho-ai", label: "Dãy trọ nhiều tầng" },
      { href: "#danh-cho-ai", label: "Nhiều nhà, nhiều nơi" },
    ],
  },
  {
    title: "Tìm hiểu",
    links: [
      { href: "#so-sanh", label: "So sánh" },
      { href: "#an-toan", label: "Minh bạch và an toàn" },
      { href: "#lo-trinh", label: "Lộ trình" },
      { href: "#hoi-dap", label: "Hỏi đáp" },
    ],
  },
  {
    title: "Tài khoản",
    links: [
      { href: "/register", label: "Tạo tài khoản" },
      { href: "/login", label: "Đăng nhập" },
      { href: "/forgot-password", label: "Quên mật khẩu" },
    ],
  },
];

/** Một link trong chân trang. Link # cùng trang dùng thẻ a thường, link sang trang khác dùng Link. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "text-white/60 transition hover:text-white";
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * Chân trang giới thiệu: thương hiệu và nút đăng ký, bốn cột liên kết, thanh bản quyền.
 * Luôn dùng nền tối cố định (không theo giao diện sáng/tối) để làm điểm kết thúc trang.
 */
export function LandingFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0A1020] px-5 pt-16 text-white">
      {/* Quầng sáng trang trí */}
      <div className="pointer-events-none absolute -top-48 left-1/2 h-96 w-180 -translate-x-1/2 rounded-full bg-[#2563EB]/25 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          {/* Thương hiệu, điểm nổi bật, nút đăng ký */}
          <div className="flex max-w-sm flex-col gap-5">
            <Link href="/gioi-thieu" className="w-fit" aria-label="Sổ Trọ, về trang giới thiệu">
              <Logo inverted />
            </Link>
            <p className="text-[15px] leading-relaxed text-white/70">
              Sổ tay thu tiền cho chủ nhà trọ: chốt số điện nước, phát hành hóa đơn cả tòa, khách quét QR là trả.
            </p>
            <ul className="flex flex-wrap gap-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-[#6EE7A0]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <LinkButton href="/register" variant="white">
                Tạo tài khoản
              </LinkButton>
              <LinkButton href="/login" variant="glass">
                Đăng nhập
              </LinkButton>
            </div>
          </div>

          {/* Bốn cột liên kết */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3 text-sm">
                <h3 className="font-semibold text-white">{column.title}</h3>
                {column.links.map((link) => (
                  <FooterLink key={link.label} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </nav>
            ))}
          </div>
        </div>

        {/* Thanh bản quyền */}
        <div className="flex flex-col-reverse gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Sổ Trọ · Làm cho chủ nhà trọ Việt Nam</span>
          <div className="flex items-center gap-5">
            <span>Biểu giá điện cập nhật 1/11/2026</span>
            <a href="#dau-trang" className="flex items-center gap-1.5 font-semibold text-white/80 transition hover:text-white">
              Lên đầu trang
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>

      {/* Chữ thương hiệu cỡ lớn, cắt ngang mép dưới */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto -mb-[0.28em] max-w-6xl select-none bg-linear-to-b from-white/15 to-white/0 bg-clip-text text-center text-[22vw] font-bold leading-none text-transparent lg:text-[220px]"
      >
        Sổ Trọ
      </div>
    </footer>
  );
}
