"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PropertyProvider } from "@/components/properties/PropertyContext";
import { useAuth } from "@/lib/auth";
import { BottomNav } from "./BottomNav";
import { MobileHeader } from "./MobileHeader";
import { Sidebar } from "./Sidebar";

/**
 * Khung của các trang cần đăng nhập. Chưa đăng nhập thì chuyển đi `guestHref`
 * (mặc định /login; trang chủ đưa khách sang trang giới thiệu).
 */
export function AppShell({ children, guestHref = "/login" }: { children: React.ReactNode; guestHref?: string }) {
  const router = useRouter();
  const { user } = useAuth();

  // ---- Chặn khách chưa đăng nhập ----
  useEffect(() => {
    if (user === null) router.replace(guestHref);
  }, [user, router, guestHref]);

  if (!user) return null;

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
