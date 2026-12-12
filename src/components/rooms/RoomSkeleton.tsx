import { LoadingRegion, Skeleton } from "@/components/ui/Skeleton";

// ---- Sơ đồ ----

/** Hai tầng ô phòng giữ chỗ, cùng lưới với RoomGrid. */
function FloorsSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      {[1, 2].map((floor) => (
        <div key={floor}>
          <Skeleton className="mb-2 h-4 w-14" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(70px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(96px,1fr))]">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-[60px] rounded-xl" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Sơ đồ phòng giữ chỗ, dùng khi sơ đồ nằm trong một khối khác (ví dụ ở Tổng quan). */
export function RoomGridSkeleton() {
  return (
    <LoadingRegion className="block">
      <FloorsSkeleton />
    </LoadingRegion>
  );
}

// ---- Trang Phòng và khách ----

/** Sơ đồ phòng và khung chi tiết phòng giữ chỗ, cùng bố cục với trang Phòng và khách. */
export function RoomBoardSkeleton() {
  return (
    <LoadingRegion className="flex flex-col gap-5 lg:flex-row lg:items-start">
      {/* Sơ đồ phòng */}
      <div className="min-w-0 flex-1 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <FloorsSkeleton />
      </div>

      {/* Chi tiết phòng */}
      <div
        aria-hidden="true"
        className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 lg:w-[360px] lg:shrink-0"
      >
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
    </LoadingRegion>
  );
}
