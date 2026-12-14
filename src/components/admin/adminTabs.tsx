import type { Tab } from "@/components/layout/tabs";

// Menu quản trị. Gói và thanh toán, giám sát, biểu giá chưa làm nên chưa đưa vào.
export const adminTabs: Tab[] = [
  {
    label: "Tổng quan",
    href: "/admin",
    exact: true,
    icon: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    label: "Chủ trọ",
    href: "/admin/owners",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  },
  {
    label: "Nhật ký",
    href: "/admin/audit",
    icon: <path d="M6 2h9l5 5v15H6z M14 2v6h6 M9 13h8 M9 17h8" />,
  },
];
