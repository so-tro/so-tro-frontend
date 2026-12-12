/** Tiêu đề một khối của trang giới thiệu: nhãn nhỏ, tiêu đề lớn, mô tả. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${center ? "mx-auto items-center text-center" : ""}`}>
      <span className="w-fit rounded-full bg-primary-soft px-3 py-1 text-[13px] font-semibold text-primary-ink">
        {eyebrow}
      </span>
      <h2 className="text-balance text-[28px] font-bold leading-tight sm:text-4xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

/** Khung một khối nội dung: căn giữa, chừa chỗ cho header dính khi nhảy tới bằng link #. */
export function LandingSection({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-14">{children}</div>
    </section>
  );
}
