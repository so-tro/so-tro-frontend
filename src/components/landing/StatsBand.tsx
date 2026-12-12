const stats = [
  { value: "1 lần bấm", label: "phát hành hóa đơn cho cả tòa" },
  { value: "0 tài khoản", label: "khách thuê phải tạo để xem hóa đơn" },
  { value: "5 bậc", label: "giá điện EVN mới, cập nhật từ 1/11/2026" },
  { value: "128 bit", label: "mã ngẫu nhiên bảo vệ mỗi link hóa đơn" },
];

/** Dải con số nổi bật ngay dưới khối mở đầu. */
export function StatsBand() {
  return (
    <section className="px-5 pb-16">
      <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.value} className="flex flex-col gap-1 border-line p-5 odd:border-r nth-[-n+2]:border-b sm:p-6 lg:border-r lg:nth-[-n+2]:border-b-0 lg:last:border-r-0">
            <dt className="order-2 text-[13px] leading-snug text-muted sm:text-sm">{stat.label}</dt>
            <dd className="order-1 text-xl font-bold text-primary sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
