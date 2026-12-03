import Link from "next/link";
import { CheckIcon } from "@/components/ui/form";

const points = [
  "Chốt số điện nước và tính tiền tự động",
  "Phát hành hóa đơn cả tòa, gửi Zalo kèm mã QR",
  "Tự gạch nợ khi khách chuyển khoản",
];

function Illustration() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <svg viewBox="0 0 520 330" width="100%" role="img" aria-label="Minh họa dãy nhà trọ nhiều tầng" className="block">
        <ellipse cx="260" cy="312" rx="250" ry="14" fill="#000" opacity=".12" />
        <circle cx="448" cy="62" r="34" fill="#FDE68A" opacity=".9" />
        <rect x="44" y="176" width="112" height="136" rx="10" fill="#BFD4FF" />
        <rect x="60" y="196" width="22" height="22" rx="5" fill="#E7EFFE" />
        <rect x="92" y="196" width="22" height="22" rx="5" fill="#E7EFFE" />
        <rect x="60" y="232" width="22" height="22" rx="5" fill="#FDE68A" />
        <rect x="92" y="232" width="22" height="22" rx="5" fill="#E7EFFE" />
        <rect x="376" y="140" width="104" height="172" rx="10" fill="#A9C4FF" />
        <rect x="392" y="160" width="24" height="24" rx="5" fill="#E7EFFE" />
        <rect x="430" y="160" width="24" height="24" rx="5" fill="#FDE68A" />
        <rect x="392" y="200" width="24" height="24" rx="5" fill="#E7EFFE" />
        <rect x="430" y="200" width="24" height="24" rx="5" fill="#E7EFFE" />
        <rect x="150" y="62" width="220" height="250" rx="14" fill="#FFFFFF" />
        <rect x="150" y="62" width="220" height="30" rx="14" fill="#2563EB" />
        <rect x="150" y="78" width="220" height="14" fill="#2563EB" />
        <rect x="212" y="68" width="96" height="16" rx="8" fill="#FFFFFF" opacity=".9" />
        {[104, 158, 212, 266].flatMap((y, row) =>
          [176, 234, 292].map((x, col) => (
            <rect
              key={`${row}-${col}`}
              x={x}
              y={y}
              width="34"
              height="34"
              rx="6"
              fill={col === 1 || (row === 1 && col === 2) ? "#FDE68A" : "#DCE8FF"}
            />
          )),
        )}
        <rect x="232" y="262" width="56" height="50" rx="8" fill="#2563EB" />
        <circle cx="278" cy="288" r="3" fill="#FFFFFF" />
        <circle cx="116" cy="300" r="22" fill="#34D399" />
        <circle cx="408" cy="304" r="18" fill="#34D399" />
      </svg>
      <div className="absolute right-[-4px] top-1.5 w-[200px] rounded-2xl bg-surface p-3 text-[13px] text-ink shadow-xl">
        <div className="text-muted">Đã thu tháng 11</div>
        <div className="mb-2 mt-0.5 text-lg font-bold">29.920.000đ</div>
        <div className="h-1.5 overflow-hidden rounded-full bg-primary-soft">
          <div className="h-full w-[77%] bg-primary" />
        </div>
      </div>
      <div className="absolute bottom-11 left-[-6px] flex items-center gap-2.5 rounded-2xl bg-surface p-3 text-[13px] text-ink shadow-xl">
        <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-ok-soft text-ok">
          <CheckIcon />
        </span>
        <div>
          <b>Phòng 105 đã thanh toán</b>
          <div className="text-xs text-muted">Tự gạch nợ lúc 09:12</div>
        </div>
      </div>
    </div>
  );
}

/** Khung hai cột của các trang tài khoản: bên trái giới thiệu, bên phải là form. */
export function AuthShell({
  topLink,
  children,
}: {
  topLink: { text: string; href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-wrap bg-page">
      <section className="relative hidden flex-1 basis-[520px] flex-col justify-between gap-7 overflow-hidden bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] p-[44px_52px] text-white lg:flex">
        <div className="absolute -right-[120px] -top-[120px] h-[340px] w-[340px] rounded-full bg-white/10" />
        <div className="absolute -left-[90px] bottom-[120px] h-[240px] w-[240px] rounded-full bg-white/[0.06]" />
        <div className="relative flex items-center gap-2.5">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[11px] bg-white font-bold text-[#2563EB]">
            S
          </div>
          <div className="text-xl font-bold">Sổ Trọ</div>
        </div>
        <div className="relative">
          <h1 className="max-w-[480px] text-4xl font-bold leading-tight">
            Thu tiền nhà trọ gọn như ghi một trang sổ
          </h1>
          <p className="mt-3 max-w-[460px] text-base leading-relaxed opacity-90">
            Dành cho chủ trọ có từ vài phòng đến vài chục phòng, dùng được ngay trên điện thoại.
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-[15px]">
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/20">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Illustration />
        </div>
      </section>

      <section className="flex flex-1 basis-[480px] flex-col justify-between gap-6 p-6 sm:p-[32px_40px]">
        <div className="flex items-center justify-between text-sm text-muted">
          <span className="flex items-center gap-2 font-bold text-ink lg:invisible">
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary text-white">S</span>
            Sổ Trọ
          </span>
          <span>
            {topLink.text}{" "}
            <Link href={topLink.href} className="font-semibold text-primary-ink">
              {topLink.label}
            </Link>
          </span>
        </div>
        <div className="mx-auto flex w-full max-w-[420px] flex-col gap-[18px]">{children}</div>
        <div className="flex flex-wrap justify-center gap-4 text-[13px] text-muted">
          <span>© 2026 Sổ Trọ</span>
          <a href="#">Điều khoản</a>
          <a href="#">Bảo mật</a>
          <a href="#">Hỗ trợ</a>
        </div>
      </section>
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h1 className="text-[30px] font-bold leading-tight">{title}</h1>
      <p className="mt-2 text-[15px] leading-normal text-muted">{subtitle}</p>
    </div>
  );
}
