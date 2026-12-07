"use client";

import { Card, InfoRow } from "@/components/ui/layout";
import { useAuth } from "@/lib/auth";

/** Khối "Hồ sơ chủ trọ". Chỉ xem, vì chưa có API sửa hồ sơ. */
export function ProfileSection() {
  const { user } = useAuth();

  return (
    <Card title="Hồ sơ chủ trọ">
      <dl>
        <InfoRow label="Họ và tên" value={user?.fullName} />
        <InfoRow label="Email" value={user?.email ?? "Chưa có"} />
        <InfoRow label="Số điện thoại" value={user?.phone ?? "Chưa có"} />
      </dl>
    </Card>
  );
}
