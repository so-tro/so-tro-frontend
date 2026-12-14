"use client";

import Link from "next/link";
import { LinkButton } from "@/components/ui/layout";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/lib/auth";

const links = [
  { href: "#tinh-nang", label: "Tính năng" },
  { href: "#cach-lam", label: "Cách làm" },
  { href: "#gia-dien", label: "Giá điện" },
  { href: "#lo-trinh", label: "Lộ trình" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
];

/** Thanh trên cùng của trang giới thiệu, dính khi cuộn. Đã đăng nhập thì hiện nút vào ứng dụng. */
export function LandingHeader() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-page/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        {/* Logo */}
        <Link href="/gioi-thieu" aria-label="Sổ Trọ, về đầu trang">
          <Logo />
        </Link>

        {/* Mục lục trang (ẩn trên điện thoại) */}
        <nav aria-label="Mục lục" className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Nút tài khoản. Lúc còn kiểm tra phiên vẫn hiện nút cho khách, vì người vào trang này phần lớn là khách mới. */}
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          {user ? (
            <LinkButton href="/" variant="primary">
              Vào ứng dụng
            </LinkButton>
          ) : (
            <>
              <span className="hidden sm:block">
                <LinkButton href="/login" variant="soft">
                  Đăng nhập
                </LinkButton>
              </span>
              <LinkButton href="/register" variant="primary">
                Tạo tài khoản
              </LinkButton>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
