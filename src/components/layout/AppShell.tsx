"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PropertyProvider } from "@/components/properties/PropertyContext";
import { useAuth } from "@/lib/auth";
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
        {/* Menu bên trái */}
        <Sidebar />
        {/* Nội dung trang */}
        <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 sm:p-8">{children}</main>
      </div>
    </PropertyProvider>
  );
}
