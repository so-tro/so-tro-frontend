"use client";

import { LinkList } from "@/components/layout/LinkList";
import { LogoutButton } from "@/components/layout/LogoutButton";
import { Card, PageHeader } from "@/components/ui/layout";

// Các màn không có chỗ trên thanh tab của điện thoại.
const links = [
  { href: "/rooms", title: "Phòng và khách", description: "Sơ đồ phòng, khách thuê, trả phòng" },
  { href: "/reminders", title: "Nhắc nợ", description: "Soạn tin nhắc khách còn nợ, gửi Zalo hoặc SMS" },
  { href: "/reports", title: "Báo cáo", description: "Phải thu, đã thu, điện nước theo tháng" },
  { href: "/properties", title: "Nhà trọ của tôi", description: "Tên và địa chỉ các nhà trọ" },
  { href: "/pricing", title: "Cấu hình giá", description: "Điện, nước, phí dịch vụ" },
  { href: "/settings", title: "Tài khoản và cài đặt", description: "Hồ sơ, tài khoản nhận tiền" },
];

export default function MorePage() {
  return (
    <>
      <PageHeader title="Thêm" subtitle="Các mục khác của Sổ Trọ." />
      <Card title="Quản lý">
        <LinkList links={links} />
      </Card>
      <LogoutButton />
    </>
  );
}
