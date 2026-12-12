import { CheckIcon } from "@/components/ui/form";
import { LinkButton } from "@/components/ui/layout";
import { HeroPreview } from "./HeroPreview";

const promises = ["Không cần cài app", "Dùng ngay trên điện thoại", "Khách thuê không cần tài khoản"];

/** Khối mở đầu: lời hứa chính, nút hành động và ảnh minh họa ứng dụng. */
export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-12 sm:pt-20">
      {/* Nền trang trí */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-120 w-120 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-60 h-80 w-80 rounded-full bg-ok/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        {/* Lời giới thiệu */}
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-medium text-muted">
            Đã cập nhật biểu giá điện 5 bậc từ 1/11/2026
          </span>
          <h1 className="text-balance text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-[56px]">
            Thu tiền nhà trọ <span className="text-primary">gọn như ghi một trang sổ</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Chốt số điện nước, phát hành hóa đơn cả tòa bằng một nút, khách quét mã QR là trả đúng số tiền. Ai còn nợ,
            nợ bao nhiêu, nhìn là biết.
          </p>

          {/* Nút hành động */}
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/register" variant="primary" size="lg">
              Tạo tài khoản
            </LinkButton>
            <LinkButton href="#cach-lam" size="lg">
              Xem cách hoạt động
            </LinkButton>
          </div>

          {/* Cam kết ngắn */}
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-ok" />
                {promise}
              </li>
            ))}
          </ul>
        </div>

        {/* Ảnh minh họa */}
        <HeroPreview />
      </div>
    </section>
  );
}
