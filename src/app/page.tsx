"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

export default function Home() {
  const router = useRouter();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (user === null) router.replace("/login");
  }, [user, router]);

  if (!user) return null;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">Sổ Trọ</h1>
      <p className="text-muted">Xin chào, {user.fullName}</p>
      <button
        onClick={async () => {
          await logout();
          router.replace("/login");
        }}
        className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold"
      >
        Đăng xuất
      </button>
    </main>
  );
}
