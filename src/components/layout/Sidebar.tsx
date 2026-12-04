"use client";

import { useRouter } from "next/navigation";
import { PropertySwitcher } from "@/components/properties/PropertySwitcher";
import { useAuth } from "@/lib/auth";
import { NavMenu } from "./NavMenu";

/** Cột bên trái: logo, menu, tên chủ trọ và nút đăng xuất. */
export function Sidebar() {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <aside className="flex flex-wrap items-center gap-4 border-b border-line bg-surface p-4 md:w-64 md:shrink-0 md:flex-col md:items-stretch md:border-b-0 md:border-r">
      {/* Logo */}
      <div className="flex items-center gap-2.5 text-[17px] font-bold">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-primary text-white">
          S
        </span>
        Sổ Trọ
      </div>

      {/* Chọn nhà đang xem */}
      <PropertySwitcher />

      {/* Menu chính */}
      <NavMenu />

      {/* Tài khoản */}
      <div className="ml-auto flex items-center gap-3 text-sm md:ml-0 md:mt-auto md:flex-col md:items-stretch">
        <span className="hidden truncate text-muted sm:block">{user?.fullName}</span>
        <button
          onClick={async () => {
            await logout();
            router.replace("/login");
          }}
          className="rounded-xl border border-line bg-surface px-4 py-2.5 font-semibold"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
