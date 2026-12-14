"use client";

import { useCallback, useState } from "react";
import { Card, LoadError } from "@/components/ui/layout";
import { Pager } from "@/components/ui/Pager";
import { ListRowsSkeleton } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { listOwnerLogins, type LoginResult } from "@/lib/admin";
import { formatDateTime } from "@/lib/format";
import { describeDevice } from "./describeDevice";

const results: Record<LoginResult, [string, string]> = {
  Success: ["Thành công", "bg-ok-soft text-ok"],
  WrongPassword: ["Sai mật khẩu", "bg-warn-soft text-warn"],
  TemporarilyLocked: ["Đang khóa tạm", "bg-warn-soft text-warn"],
  AccountLocked: ["Tài khoản bị khóa", "bg-danger-soft text-danger"],
  EmailNotVerified: ["Chưa xác thực email", "bg-warn-soft text-warn"],
};

/** Các lần đăng nhập vào tài khoản của một chủ trọ, mới nhất đứng trước. */
export function LoginHistory({ ownerId }: { ownerId: string }) {
  // ---- State và tải dữ liệu ----
  const [page, setPage] = useState(1);
  const fetchLogins = useCallback(() => listOwnerLogins(ownerId, page), [ownerId, page]);
  const { data, error, reload } = useLoad(fetchLogins);

  return (
    <Card title="Lịch sử đăng nhập">
      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <ListRowsSkeleton rows={3} />
      ) : data.items.length === 0 ? (
        <p className="text-sm text-muted">Chưa có lần đăng nhập nào được ghi lại.</p>
      ) : (
        <>
          <ul>
            {data.items.map((item) => {
              const [label, style] = results[item.result];
              return (
                <li key={item.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-line py-3 text-sm">
                  {/* Thời điểm và thiết bị */}
                  <div className="min-w-0 break-words">
                    <p className="font-semibold">{formatDateTime(item.at)}</p>
                    <p className="text-[13px] text-muted">
                      {describeDevice(item.userAgent)}
                      {item.ip && ` · ${item.ip}`}
                      {item.method === "Google" && " · Google"}
                    </p>
                  </div>

                  {/* Kết quả */}
                  <span className={`h-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>{label}</span>
                </li>
              );
            })}
          </ul>
          <Pager page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
        </>
      )}
    </Card>
  );
}
