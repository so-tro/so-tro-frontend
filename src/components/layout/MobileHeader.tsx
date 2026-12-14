"use client";

import Link from "next/link";
import { PropertySwitcher } from "@/components/properties/PropertySwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/lib/auth";

/** Thanh trên cùng ở điện thoại: nhà đang xem và lối vào tài khoản. */
export function MobileHeader() {
  const { user } = useAuth();

  return (
    <div className="flex items-center gap-2.5 px-4 pt-4 md:hidden">
      <div className="flex min-w-0 flex-1 flex-col">
        <PropertySwitcher />
      </div>
      <ThemeToggle />
      <Link
        href="/settings"
        aria-label="Tài khoản và cài đặt"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary-ink"
      >
        {user?.fullName.trim().charAt(0).toUpperCase()}
      </Link>
    </div>
  );
}
