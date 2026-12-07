"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/layout";
import { useAuth } from "@/lib/auth";

/** Nút đăng xuất rồi quay về trang đăng nhập. */
export function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <Button
      variant="danger"
      onClick={async () => {
        await logout();
        router.replace("/login");
      }}
    >
      Đăng xuất
    </Button>
  );
}
