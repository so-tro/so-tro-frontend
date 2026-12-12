import { PropertySwitcher } from "@/components/properties/PropertySwitcher";
import { Logo } from "@/components/ui/Logo";
import { NavMenu } from "./NavMenu";

/** Cột bên trái trên màn rộng: logo, nhà đang xem, menu. */
export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-5 border-r border-line bg-surface px-4 py-5 md:flex">
      {/* Logo */}
      <Logo className="px-1.5" />

      {/* Chọn nhà đang xem */}
      <PropertySwitcher />

      {/* Menu chính */}
      <NavMenu />
    </aside>
  );
}
