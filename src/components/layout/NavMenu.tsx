"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tabs } from "./tabs";

/** Menu chính, dựng từ mảng tabs. */
export function NavMenu() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu chính"
      className="order-last flex w-full gap-1 overflow-x-auto md:order-none md:w-auto md:flex-col"
    >
      {tabs.map((tab) => {
        const base = "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-[10px] px-3 py-2.5 text-[15px]";
        const content = (
          <>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {tab.icon}
            </svg>
            {tab.label}
          </>
        );
        if (!tab.href)
          return (
            <span key={tab.label} aria-disabled="true" title="Sắp có" className={`${base} text-muted opacity-50`}>
              {content}
            </span>
          );
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.label}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`${base} ${active ? "bg-primary-soft font-semibold text-primary-ink" : "text-muted"}`}
          >
            {content}
          </Link>
        );
      })}
    </nav>
  );
}
