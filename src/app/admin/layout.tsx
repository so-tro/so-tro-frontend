import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = { title: "Quản trị · Sổ Trọ" };

/** Khu quản trị dùng khung riêng, tách khỏi khung của chủ trọ. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
