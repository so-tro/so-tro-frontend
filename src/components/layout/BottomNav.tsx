import { NavItem } from "./NavItem";
import { mobileTabs } from "./tabs";

/** Thanh tab dưới đáy trên điện thoại. */
export function BottomNav() {
  return (
    <nav
      aria-label="Menu chính"
      className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {mobileTabs.map((tab) => (
        <NavItem
          key={tab.label}
          tab={tab}
          className="flex flex-col items-center gap-1 py-2.5 text-xs"
          activeClassName="font-semibold text-primary-ink"
        />
      ))}
    </nav>
  );
}
