import { LoadingRegion, Skeleton } from "@/components/ui/Skeleton";

/** Bảng chốt số giữ chỗ: thanh tiến độ và vài dòng phòng, mỗi dòng có hai ô nhập (điện, nước). */
export function ReadingSkeleton() {
  return (
    <LoadingRegion>
      {/* Tiến độ chốt số */}
      <div aria-hidden="true" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
        <Skeleton className="h-4 w-52 max-w-full" />
        <Skeleton className="h-2 w-full rounded-full" />
      </div>

      {/* Các phòng */}
      <div aria-hidden="true" className="rounded-2xl border border-line bg-surface">
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="flex flex-col gap-3 border-t border-line px-4 py-3.5 first:border-t-0 xl:grid xl:grid-cols-[110px_1fr_1fr_130px] xl:items-center xl:gap-5 xl:px-5"
          >
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-5 w-14" />
              <Skeleton className="h-3.5 w-24" />
            </div>
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-5 w-24 xl:ml-auto" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}
