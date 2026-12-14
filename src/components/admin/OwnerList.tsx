import Link from "next/link";
import type { AdminOwner } from "@/lib/admin";
import { formatDay } from "@/lib/format";
import { OwnerStatusBadge } from "./OwnerStatusBadge";

/** Danh sách chủ trọ, mỗi dòng mở trang chi tiết. */
export function OwnerList({ owners }: { owners: AdminOwner[] }) {
  return (
    <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
      {owners.map((owner) => (
        <li key={owner.id} className="border-t border-line first:border-t-0">
          <Link
            href={`/admin/owners/${owner.id}`}
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3.5 hover:bg-page md:px-5"
          >
            {/* Tên và liên hệ */}
            <span className="min-w-0 flex-1 basis-52 break-words">
              <span className="block text-sm font-semibold">{owner.fullName}</span>
              <span className="block text-[13px] text-muted">{owner.email ?? owner.phone}</span>
            </span>

            {/* Quy mô và ngày đăng ký */}
            <span className="text-[13px] text-muted">
              {owner.properties} nhà · {owner.rooms} phòng
            </span>
            <span className="w-32 text-[13px] text-muted">Đăng ký {formatDay(owner.createdAt)}</span>
            <span className="w-28 text-right">
              <OwnerStatusBadge status={owner.status} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
