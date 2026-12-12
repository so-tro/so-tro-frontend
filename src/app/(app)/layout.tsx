import { AppShell } from "@/components/layout/AppShell";

/**
 * Layout chung của các trang cần đăng nhập. Khung (menu, nhà đang xem) nằm ở đây nên được giữ nguyên
 * khi chuyển trang, không dựng lại và không tải lại danh sách nhà trọ ở mỗi lần chuyển.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
