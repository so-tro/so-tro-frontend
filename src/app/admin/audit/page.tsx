"use client";

import { useCallback, useState } from "react";
import { AuditList } from "@/components/admin/AuditList";
import { Card, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { Pager } from "@/components/ui/Pager";
import { CardSkeleton, LoadingRegion } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { listAuditLogs } from "@/lib/admin";

export default function AdminAuditPage() {
  // ---- State và tải dữ liệu ----
  const [page, setPage] = useState(1);
  const fetchLogs = useCallback(() => listAuditLogs(page), [page]);
  const { data, error, reload } = useLoad(fetchLogs);

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Nhật ký hoạt động" subtitle="Mọi thao tác của quản trị viên, không sửa hoặc xóa được." />

      {/* Danh sách, mới nhất đứng trước */}
      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <LoadingRegion>
          <CardSkeleton rows={5} />
        </LoadingRegion>
      ) : data.items.length === 0 ? (
        <EmptyState>Chưa có thao tác nào.</EmptyState>
      ) : (
        <>
          <Card title={`${data.total} thao tác`}>
            <AuditList logs={data.items} />
          </Card>
          <Pager page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
        </>
      )}
    </>
  );
}
