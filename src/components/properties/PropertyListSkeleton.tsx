import { LoadingRegion, Skeleton } from "@/components/ui/Skeleton";

/** Lưới thẻ nhà trọ giữ chỗ, cùng lưới với danh sách ở trang Nhà trọ. */
export function PropertyListSkeleton() {
  return (
    <LoadingRegion className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          aria-hidden="true"
          className="flex flex-col gap-3 rounded-2xl border-2 border-line bg-surface p-5"
        >
          {/* Tên và địa chỉ */}
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-40 max-w-full" />
              <Skeleton className="h-3.5 w-56 max-w-full" />
            </div>
          </div>

          {/* Số liệu */}
          <div>
            {[1, 2, 3].map((row) => (
              <div key={row} className="flex justify-between gap-3 border-t border-line py-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>

          {/* Thao tác */}
          <div className="flex gap-2.5">
            <Skeleton className="h-10 flex-1 rounded-xl" />
            <Skeleton className="h-10 flex-1 rounded-xl" />
          </div>
        </div>
      ))}
    </LoadingRegion>
  );
}
