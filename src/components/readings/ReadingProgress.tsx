/** Thanh tiến độ số phòng đã nhập đủ và số đồng hồ tiêu thụ cao. */
export function ReadingProgress({ done, total, high }: { done: number; total: number; high: number }) {
  return (
    <section className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface p-4">
      <div className="min-w-[220px] flex-1">
        <div className="text-sm font-semibold">
          Đã nhập {done} / {total} phòng
        </div>
        <progress
          value={done}
          max={total}
          aria-label="Tiến độ chốt số"
          className="mt-2 block h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-primary"
        />
      </div>
      {high > 0 && (
        <div className="rounded-xl bg-warn-soft px-3.5 py-2 text-sm font-semibold text-warn">
          {high} đồng hồ tiêu thụ cao bất thường
        </div>
      )}
    </section>
  );
}
