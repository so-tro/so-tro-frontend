import type { OwnerStatus } from "@/lib/admin";

const badges: Record<OwnerStatus, [string, string]> = {
  Active: ["Đang dùng", "bg-ok-soft text-ok"],
  PendingVerification: ["Chờ xác thực", "bg-warn-soft text-warn"],
  Locked: ["Bị khóa", "bg-danger-soft text-danger"],
};

/** Nhãn trạng thái tài khoản chủ trọ. */
export function OwnerStatusBadge({ status }: { status: OwnerStatus }) {
  const [label, style] = badges[status];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>{label}</span>;
}
