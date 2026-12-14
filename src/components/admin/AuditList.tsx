import Link from "next/link";
import type { AuditAction, AuditLog } from "@/lib/admin";
import { formatDateTime } from "@/lib/format";

const actionLabels: Record<AuditAction, string> = {
  LockOwner: "Khóa tài khoản",
  UnlockOwner: "Mở khóa tài khoản",
  ResetPassword: "Gửi đặt lại mật khẩu",
};

/** Các dòng nhật ký: ai làm gì, với ai, lúc nào, từ đâu. */
export function AuditList({ logs }: { logs: AuditLog[] }) {
  return (
    <ul className="flex flex-col">
      {logs.map((log) => (
        <li key={log.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-line py-3 text-sm">
          <div className="min-w-0 break-words">
            <p>
              <span className="font-semibold">{actionLabels[log.action]}</span>{" "}
              <Link href={`/admin/owners/${log.targetId}`} className="text-primary-ink">
                {log.targetName}
              </Link>
            </p>
            {log.detail && <p className="text-[13px] text-muted">{log.detail}</p>}
          </div>
          <p className="text-right text-[13px] text-muted">
            {formatDateTime(log.at)}
            <br />
            {log.adminName}
            {log.ip && ` · ${log.ip}`}
          </p>
        </li>
      ))}
    </ul>
  );
}
