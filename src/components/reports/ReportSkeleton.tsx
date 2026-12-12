import { CardSkeleton, LoadingRegion, Skeleton, StatCardsSkeleton } from "@/components/ui/Skeleton";

/** Báo cáo của kỳ giữ chỗ: ba ô số, thanh tiến độ, bảng 6 kỳ (nếu có) và hai khối bên dưới. */
export function ReportSkeleton({ withTable = false }: { withTable?: boolean }) {
  return (
    <LoadingRegion>
      {/* Ba con số */}
      <StatCardsSkeleton />

      {/* Tiến độ thu */}
      <div aria-hidden="true" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
        <Skeleton className="h-4 w-52 max-w-full" />
        <Skeleton className="h-2 w-full rounded-full" />
      </div>

      {/* Bảng 6 kỳ */}
      {withTable && <CardSkeleton rows={6} />}

      {/* Phòng còn nợ / tiền nhận trong tháng */}
      <div aria-hidden="true" className="grid items-start gap-5 lg:grid-cols-2">
        <CardSkeleton rows={4} />
        <CardSkeleton rows={4} />
      </div>
    </LoadingRegion>
  );
}
