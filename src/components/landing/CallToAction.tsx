import { LinkButton } from "@/components/ui/layout";

/** Dải kêu gọi tạo tài khoản ở cuối trang. */
export function CallToAction() {
  return (
    <section className="px-5 pb-20">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-[32px] bg-linear-to-br from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] px-6 py-16 text-center text-white">
        {/* Vòng tròn trang trí */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/6" />

        <h2 className="relative max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Tháng này, thử chốt sổ bằng Sổ Trọ
        </h2>
        <p className="relative max-w-xl text-base leading-relaxed opacity-90">
          Tạo nhà, thêm phòng hàng loạt theo tầng, nhập giá điện nước. Vài phút là sẵn sàng cho kỳ thu tiền tới.
        </p>
        <div className="relative flex flex-wrap justify-center gap-3">
          <LinkButton href="/register" variant="white" size="lg">
            Tạo tài khoản
          </LinkButton>
          <LinkButton href="/login" variant="glass" size="lg">
            Tôi đã có tài khoản
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
