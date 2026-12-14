"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShellSkeleton } from "@/components/layout/AppShellSkeleton";
import { LogoutButton } from "@/components/layout/LogoutButton";
import { NavItem } from "@/components/layout/NavItem";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/lib/auth";
import { adminTabs } from "./adminTabs";

/**
 * Khung của khu quản trị: cột menu (màn rộng) hoặc thanh trên (điện thoại).
 * Chỉ admin vào được: khách sang /login, chủ trọ về trang chủ. Backend cũng chặn API theo vai trò.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";

  // ---- Chặn người không phải admin ----
  useEffect(() => {
    if (user === null) router.replace("/login");
    else if (user && !isAdmin) router.replace("/");
  }, [user, isAdmin, router]);

  if (user === undefined) return <AppShellSkeleton />;
  if (!user || !isAdmin) return null;

  const nav = (className: string) => (
    <nav aria-label="Menu quản trị" className={className}>
      {adminTabs.map((tab) => (
        <NavItem
          key={tab.label}
          tab={tab}
          className="flex shrink-0 items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px]"
          activeClassName="bg-primary-soft font-semibold text-primary-ink"
        />
      ))}
    </nav>
  );

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      {/* Cột menu (màn rộng) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 self-start flex-col gap-5 overflow-y-auto border-r border-line bg-surface px-4 py-5 md:flex">
        <div className="flex items-center justify-between gap-2">
          <Logo className="px-1.5" />
          <ThemeToggle />
        </div>
        <p className="px-3 text-xs font-bold tracking-widest text-muted">QUẢN TRỊ</p>
        {nav("flex flex-col gap-1")}

        {/* Tài khoản đang đăng nhập */}
        <div className="mt-auto flex flex-col gap-2.5 border-t border-line pt-4">
          <div className="min-w-0 px-1.5">
            <p className="truncate text-sm font-semibold">{user.fullName}</p>
            <p className="truncate text-[13px] text-muted">{user.email}</p>
          </div>
          <LogoutButton />
        </div>
      </aside>

      {/* Thanh trên (điện thoại) */}
      <header className="flex flex-col gap-3 border-b border-line bg-surface p-4 md:hidden">
        <div className="flex items-center gap-2.5">
          <Logo className="mr-auto" />
          <ThemeToggle />
          <LogoutButton />
        </div>
        {nav("flex gap-1 overflow-x-auto")}
      </header>

      {/* Nội dung */}
      <main data-app className="flex min-w-0 flex-1 flex-col gap-5 p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
