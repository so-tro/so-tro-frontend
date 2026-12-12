import { CardSkeleton, LoadingRegion } from "@/components/ui/Skeleton";

/** Các khối cấu hình giá giữ chỗ: điện, nước, phí dịch vụ, tùy chọn hóa đơn. */
export function PricingSkeleton() {
  return (
    <LoadingRegion>
      <CardSkeleton rows={3} />
      <CardSkeleton rows={3} />
      <CardSkeleton rows={2} />
      <CardSkeleton rows={3} />
    </LoadingRegion>
  );
}
