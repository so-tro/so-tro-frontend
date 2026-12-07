import { NavItem } from "./NavItem";
import { tabs } from "./tabs";

/** Menu chính ở cột bên trái, dựng từ mảng tabs. */
export function NavMenu() {
  return (
    <nav aria-label="Menu chính" className="flex flex-col gap-1">
      {tabs.map((tab) => (
        <NavItem
          key={tab.label}
          tab={tab}
          className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px]"
          activeClassName="bg-primary-soft font-semibold text-primary-ink"
        />
      ))}
    </nav>
  );
}
