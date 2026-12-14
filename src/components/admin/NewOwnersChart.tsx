/** Cột số chủ trọ đăng ký mới theo từng tháng. */
export function NewOwnersChart({ months }: { months: { month: string; count: number }[] }) {
  const max = Math.max(1, ...months.map((item) => item.count));

  return (
    <ul className="flex h-40 items-end gap-3">
      {months.map((item) => (
        <li key={item.month} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-xs font-semibold">{item.count}</span>
          <span
            aria-hidden="true"
            className="w-full max-w-10 rounded-t-md bg-primary"
            style={{ height: `${(item.count / max) * 100}px`, minHeight: 2 }}
          />
          <span className="text-xs text-muted">T{Number(item.month.slice(5, 7))}</span>
        </li>
      ))}
    </ul>
  );
}
