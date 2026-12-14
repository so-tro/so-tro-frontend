"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PropertyProvider } from "@/components/properties/PropertyContext";
import { useAuth } from "@/lib/auth";
import { AppShellSkeleton } from "./AppShellSkeleton";
import { BottomNav } from "./BottomNav";
import { MobileHeader } from "./MobileHeader";
import { Sidebar } from "./Sidebar";

/**
 * Khung của các trang cần đăng nhập, đặt trong layout của nhóm (app) để giữ nguyên khi chuyển trang.
 * Chưa đăng nhập thì chuyển đi: trang chủ đưa khách sang trang giới thiệu, các trang khác sang /login.
 * Admin không có nhà trọ nên được đưa sang khu quản trị.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";

  // ---- Chặn khách chưa đăng nhập, chuyển admin ----
  // Đọc địa chỉ trong effect thay vì dùng usePathname lúc render: hook đó chặn prerender các trang có tham số
  // như /invoices/[id] khi build.
  useEffect(() => {
    if (user === null) router.replace(window.location.pathname === "/" ? "/gioi-thieu" : "/login");
    else if (isAdmin) router.replace("/admin");
  }, [user, isAdmin, router]);

  // Đang kiểm tra phiên thì hiện khung giữ chỗ; khách chưa đăng nhập đang được chuyển đi nên để trống.
  if (user === undefined) return <AppShellSkeleton />;
  if (!user || isAdmin) return null;

  return (
    <PropertyProvider>
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Menu bên trái (màn rộng) hoặc thanh trên (điện thoại) */}
        <Sidebar />
        <MobileHeader />
        {/* Nội dung trang. data-app: đổi kiểu ô nhập theo thiết kế bên trong ứng dụng. */}
        <main data-app className="flex min-w-0 flex-1 flex-col gap-5 p-4 pb-24 md:p-8">
          {children}
        </main>
        {/* Thanh tab dưới đáy (điện thoại) */}
        <BottomNav />
      </div>
    </PropertyProvider>
  );
}
