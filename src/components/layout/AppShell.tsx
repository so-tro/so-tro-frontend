"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PropertyProvider } from "@/components/properties/PropertyContext";
import { useAuth } from "@/lib/auth";
import { BottomNav } from "./BottomNav";
import { MobileHeader } from "./MobileHeader";
import { Sidebar } from "./Sidebar";

/** Khung của các trang cần đăng nhập. Chưa đăng nhập thì chuyển về /login. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user } = useAuth();

  // ---- Chặn khách chưa đăng nhập ----
  useEffect(() => {
    if (user === null) router.replace("/login");
  }, [user, router]);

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
