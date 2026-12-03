"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/lib/auth";

export default function Home() {
  const { user } = useAuth();

  return (
    <AppShell>
      <h1 className="text-[26px] font-bold">Xin chào, {user?.fullName}</h1>
      <p className="text-muted">
        Bắt đầu bằng việc khai báo{" "}
        <Link href="/properties" className="font-semibold text-primary-ink">
          nhà trọ của bạn
        </Link>
        .
      </p>
    </AppShell>
  );
}
