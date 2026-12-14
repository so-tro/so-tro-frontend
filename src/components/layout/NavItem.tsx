"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIcon } from "./NavIcon";
import type { Tab } from "./tabs";

/** Một mục menu. Mục chưa có `href` hiện mờ, không bấm được. */
export function NavItem({
  tab,
  className,
  activeClassName,
}: {
  tab: Tab;
  className: string;
  activeClassName: string;
}) {
  const pathname = usePathname();
  const content = (
    <>
      <NavIcon>{tab.icon}</NavIcon>
      {tab.label}
    </>
  );

  if (!tab.href)
    return (
      <span aria-disabled="true" title="Sắp có" className={`${className} text-muted opacity-50`}>
        {content}
      </span>
    );

  // Trang con (ví dụ /invoices/123) cũng làm sáng mục cha.
  const active =
    pathname === tab.href ||
    (!tab.exact && tab.href !== "/" && pathname.startsWith(`${tab.href}/`)) ||
    tab.also?.includes(pathname) === true;
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? activeClassName : "text-muted"}`}
    >
      {content}
    </Link>
  );
}
