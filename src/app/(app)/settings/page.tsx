"use client";

import { LinkList } from "@/components/layout/LinkList";
import { LogoutButton } from "@/components/layout/LogoutButton";
import { BankAccountSection } from "@/components/settings/BankAccountSection";
import { ProfileSection } from "@/components/settings/ProfileSection";
import { InstallSection } from "@/components/settings/InstallSection";
import { ThemeSection } from "@/components/settings/ThemeSection";
import { Card, PageHeader } from "@/components/ui/layout";

// Các màn con của Cài đặt.
const links = [
  { href: "/properties", title: "Nhà trọ của tôi", description: "Tên và địa chỉ các nhà trọ" },
  { href: "/pricing", title: "Cấu hình giá", description: "Điện, nước, phí dịch vụ của từng nhà" },
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Cài đặt" subtitle="Hồ sơ, nhà trọ và tài khoản nhận tiền." />

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        {/* Cột trái */}
        <div className="flex min-w-0 flex-col gap-5">
          <ProfileSection />
          <ThemeSection />
          <InstallSection />
          <Card title="Nhà trọ">
            <LinkList links={links} />
          </Card>
        </div>

        {/* Cột phải */}
        <div className="flex min-w-0 flex-col gap-5">
          <BankAccountSection />
          <Card title="Phiên đăng nhập">
            <div>
              <LogoutButton />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
