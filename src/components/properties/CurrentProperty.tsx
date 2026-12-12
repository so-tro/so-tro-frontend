"use client";

import Link from "next/link";
import { EmptyState, LoadError } from "@/components/ui/layout";
import { PageSkeleton } from "@/components/ui/Skeleton";
import type { Property } from "@/lib/properties";
import { useProperties } from "./PropertyContext";

/** Chờ biết nhà đang xem rồi mới hiện nội dung của nhà đó. */
export function CurrentProperty({
  emptyHint,
  children,
}: {
  /** Việc cần có nhà trọ trước, ví dụ "tạo phòng". */
  emptyHint: string;
  children: (property: Property) => React.ReactNode;
}) {
  const { properties, error, current, reload } = useProperties();

  if (error) return <LoadError message={error.message} onRetry={reload} />;
  if (!properties) return <PageSkeleton />;
  if (!current)
    return (
      <EmptyState>
        Bạn chưa có nhà trọ nào.{" "}
        <Link href="/properties" className="font-semibold text-primary-ink">
          Thêm nhà trọ
        </Link>{" "}
        trước khi {emptyHint}.
      </EmptyState>
    );

  // key: đổi nhà thì bỏ trạng thái cũ và tải lại từ đầu.
  return <div key={current.id} className="contents">{children(current)}</div>;
}
