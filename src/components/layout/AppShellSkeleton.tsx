import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

/** Khung ứng dụng giữ chỗ trong lúc kiểm tra phiên đăng nhập: cột menu và một trang trống. */
export function AppShellSkeleton() {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      {/* Cột menu (màn rộng), cùng kích thước với Sidebar */}
      <aside
        aria-hidden="true"
        className="sticky top-0 hidden h-screen w-64 shrink-0 self-start flex-col gap-5 border-r border-line bg-surface px-4 py-5 md:flex"
      >
        <Skeleton className="mx-1.5 h-[34px] w-32" />
        <Skeleton className="h-[76px] rounded-xl" />
        <div className="flex flex-col gap-1">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-11 rounded-[10px]" />
          ))}
        </div>
      </aside>

      {/* Nội dung */}
      <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 pb-24 md:p-8">
        <PageSkeleton />
      </main>
    </div>
  );
}
