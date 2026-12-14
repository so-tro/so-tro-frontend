import { Button } from "./layout";

/** Nút chuyển trang của danh sách dài. Một trang thì không hiện. */
export function Pager({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;

  return (
    <nav aria-label="Phân trang" className="flex items-center justify-center gap-3 text-sm text-muted">
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ‹ Trước
      </Button>
      <span>
        Trang {page} / {pages}
      </span>
      <Button disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Sau ›
      </Button>
    </nav>
  );
}
