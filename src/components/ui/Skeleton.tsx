// ---- Khối cơ bản ----

/** Khối xám nhấp nháy giữ chỗ cho nội dung đang tải. Người chọn giảm chuyển động thì đứng yên. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`rounded-md bg-line motion-safe:animate-pulse ${className}`} />;
}

/**
 * Bọc một cụm skeleton để trình đọc màn hình đọc "Đang tải…" (các khối bên trong đã bị ẩn).
 * `className` thay hẳn bố cục mặc định, là cột dọc cách nhau như các khối trong trang.
 */
export function LoadingRegion({
  children,
  className = "flex flex-col gap-5",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Đang tải…</span>
      {children}
    </div>
  );
}

// ---- Khung trang ----

/** Tiêu đề trang giữ chỗ, cao bằng PageHeader. */
export function PageHeaderSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-[63px] flex-col justify-center gap-2.5">
      <Skeleton className="h-7 w-56 max-w-full" />
      <Skeleton className="h-4 w-80 max-w-full" />
    </div>
  );
}

/** Cả trang giữ chỗ khi chưa biết trang đó hiện gì: tiêu đề và một khối nội dung. */
export function PageSkeleton() {
  return (
    <LoadingRegion>
      <PageHeaderSkeleton />
      <CardSkeleton rows={4} />
    </LoadingRegion>
  );
}

// ---- Khối nội dung ----

/** Hàng ô số liệu giữ chỗ, giống StatCard. `className` đổi số cột. */
export function StatCardsSkeleton({
  count = 3,
  className = "grid-cols-1 sm:grid-cols-3",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`grid gap-3 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex min-w-0 flex-col gap-2.5 rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="h-7 w-28 max-w-full" />
          <Skeleton className="h-3.5 w-20" />
        </div>
      ))}
    </div>
  );
}

/** Thẻ có tiêu đề và vài dòng "nhãn .... giá trị" giữ chỗ, giống Card chứa InfoRow. */
export function CardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <section aria-hidden="true" className="flex min-w-0 flex-col gap-3.5 rounded-2xl border border-line bg-surface p-5">
      <Skeleton className="h-5 w-40 max-w-full" />
      <div>
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex justify-between gap-3 border-t border-line py-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Danh sách dòng giữ chỗ, giống DebtList và InvoiceList: số phòng, tên, số tiền. */
export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <section aria-hidden="true" className="rounded-2xl border border-line bg-surface">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-3 border-t border-line px-4 py-3.5 first:border-t-0 md:px-5">
          <Skeleton className="h-5 w-14 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-36 max-w-full" />
            <Skeleton className="h-3.5 w-48 max-w-full" />
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-3.5 w-14" />
          </div>
        </div>
      ))}
    </section>
  );
}

/** Các dòng bấm được giữ chỗ trong một Card, giống ListRow (tài khoản nhận tiền, phí dịch vụ). */
export function ListRowsSkeleton({ rows = 2 }: { rows?: number }) {
  return (
    <LoadingRegion className="flex flex-col gap-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} aria-hidden="true" className="flex items-center justify-between gap-3 border-t border-line pt-3">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3.5 w-28" />
          </div>
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </LoadingRegion>
  );
}

/** Vài ô nhập giữ chỗ trong một Card. */
export function FieldsSkeleton({ count = 2 }: { count?: number }) {
  return (
    <LoadingRegion className="flex flex-col gap-3">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="h-11 w-full rounded-xl" />
      ))}
    </LoadingRegion>
  );
}
