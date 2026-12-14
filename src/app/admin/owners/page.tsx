"use client";

import { useCallback, useEffect, useState } from "react";
import { OwnerList } from "@/components/admin/OwnerList";
import { Field } from "@/components/ui/form";
import { EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { Pager } from "@/components/ui/Pager";
import { Segmented } from "@/components/ui/Segmented";
import { ListSkeleton, LoadingRegion } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { listOwners, type OwnerStatus } from "@/lib/admin";

const statusOptions: { value: OwnerStatus | "all"; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "Active", label: "Đang dùng" },
  { value: "PendingVerification", label: "Chờ xác thực" },
  { value: "Locked", label: "Bị khóa" },
];

export default function AdminOwnersPage() {
  // ---- State ----
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<OwnerStatus | "all">("all");
  const [page, setPage] = useState(1);

  // Đợi ngừng gõ rồi mới tìm, và quay về trang đầu.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [input]);

  // ---- Tải dữ liệu ----
  const fetchOwners = useCallback(() => listOwners(search, status, page), [search, status, page]);
  const { data, error, reload } = useLoad(fetchOwners);

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Chủ trọ" subtitle={data ? `${data.total} tài khoản` : "Tài khoản đăng ký trên hệ thống"} />

      {/* Tìm và lọc */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex min-w-0 flex-1 basis-64">
          <Field
            label="Tìm theo tên, email, số điện thoại"
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <Segmented
          value={status}
          options={statusOptions}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        />
      </div>

      {/* Danh sách */}
      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <LoadingRegion>
          <ListSkeleton />
        </LoadingRegion>
      ) : data.items.length === 0 ? (
        <EmptyState>Không có chủ trọ nào phù hợp.</EmptyState>
      ) : (
        <>
          <OwnerList owners={data.items} />
          <Pager page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
        </>
      )}
    </>
  );
}
