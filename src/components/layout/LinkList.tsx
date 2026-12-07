import Link from "next/link";

/** Danh sách lối vào các màn con. */
export function LinkList({ links }: { links: { href: string; title: string; description: string }[] }) {
  return (
    <>
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="flex justify-between gap-3 border-t border-line pt-3">
          <span>
            <span className="block text-sm font-semibold">{link.title}</span>
            <span className="block text-[13px] text-muted">{link.description}</span>
          </span>
          <span aria-hidden="true" className="text-muted">
            ›
          </span>
        </Link>
      ))}
    </>
  );
}
