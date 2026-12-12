import {
  CardSkeleton,
  LoadingRegion,
  PageHeaderSkeleton,
  Skeleton,
} from "@/components/ui/Skeleton";

// ---- Trang chi tiết hóa đơn ----

/** Chi tiết hóa đơn giữ chỗ: tiêu đề, bảng các khoản bên trái, trạng thái và thao tác bên phải. */
export function InvoiceDetailSkeleton() {
  return (
    <LoadingRegion>
      <PageHeaderSkeleton />

      <div aria-hidden="true" className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
        {/* Các khoản */}
        <CardSkeleton rows={6} />

        {/* Trạng thái và thao tác */}
        <div className="flex flex-col gap-5">
          <CardSkeleton rows={1} />
          <div className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5">
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </LoadingRegion>
  );
}

// ---- Trang người thuê xem hóa đơn ----

/** Hóa đơn công khai giữ chỗ: đầu hóa đơn, số tiền phải trả và bảng các khoản. */
export function PublicInvoiceSkeleton() {
  return (
    <LoadingRegion className="flex flex-col gap-4">
      {/* Đầu hóa đơn */}
      <div aria-hidden="true" className="flex flex-col gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-7 w-56 max-w-full" />
        <Skeleton className="h-4 w-64 max-w-full" />
      </div>

      {/* Số tiền */}
      <div aria-hidden="true" className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-44" />
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Các khoản */}
      <CardSkeleton rows={5} />
    </LoadingRegion>
  );
}
