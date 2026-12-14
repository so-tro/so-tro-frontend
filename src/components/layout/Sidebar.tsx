import { PropertySwitcher } from "@/components/properties/PropertySwitcher";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NavMenu } from "./NavMenu";

/**
 * Cột bên trái trên màn rộng: logo, nhà đang xem, menu.
 * Ghim đứng yên theo khung nhìn (sticky + cao bằng màn hình), chỉ nội dung bên phải cuộn;
 * màn thấp hơn menu thì cuộn riêng trong cột.
 */
export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 self-start flex-col gap-5 overflow-y-auto border-r border-line bg-surface px-4 py-5 md:flex">
      {/* Logo và nút đổi giao diện sáng, tối */}
      <div className="flex items-center justify-between gap-2">
        <Logo className="px-1.5" />
        <ThemeToggle />
      </div>

      {/* Chọn nhà đang xem */}
      <PropertySwitcher />

      {/* Menu chính */}
      <NavMenu />
    </aside>
  );
}
