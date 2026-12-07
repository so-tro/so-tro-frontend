import { PropertySwitcher } from "@/components/properties/PropertySwitcher";
import { NavMenu } from "./NavMenu";

/** Cột bên trái trên màn rộng: logo, nhà đang xem, menu. */
export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-5 border-r border-line bg-surface px-4 py-5 md:flex">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-1.5 text-[17px] font-bold">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-primary text-white">
          S
        </span>
        Sổ Trọ
      </div>

      {/* Chọn nhà đang xem */}
      <PropertySwitcher />

      {/* Menu chính */}
      <NavMenu />
    </aside>
  );
}
