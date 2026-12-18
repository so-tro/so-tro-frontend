export type Tab = {
  label: string;
  href?: string;
  /** Chỉ sáng khi đúng địa chỉ, không tính trang con. */
  exact?: boolean;
  /** Các trang con cũng làm sáng tab này. */
  also?: string[];
  /** Phần ruột của icon, thẻ <svg> do NavMenu dựng. */
  icon: React.ReactNode;
};

// Menu theo thiết kế. Mục chưa có href là màn chưa làm: hiện mờ, không bấm được.
export const tabs: Tab[] = [
  {
    label: "Tổng quan",
    href: "/",
    icon: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    label: "Phòng và khách",
    href: "/rooms",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </>
    ),
  },
  {
    label: "Chốt số điện nước",
    href: "/readings",
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  },
  {
    label: "Hóa đơn",
    href: "/invoices",
    icon: <path d="M6 2h9l5 5v15H6z M14 2v6h6 M9 13h8 M9 17h8" />,
  },
  {
    label: "Công nợ",
    href: "/debts",
    icon: <path d="M3 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 7l2-3h12 M16 14h3" />,
  },
  {
    label: "Đối soát",
    icon: <path d="M4 12l5 5L20 6" />,
  },
  {
    label: "Nhắc nợ",
    href: "/reminders",
    icon: <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7 M10 20a2 2 0 0 0 4 0" />,
  },
  {
    label: "Báo cáo",
    href: "/reports",
    icon: <path d="M4 20V10 M10 20V4 M16 20v-8 M22 20H2" />,
  },
  {
    label: "Cài đặt",
    href: "/settings",
    also: ["/properties", "/pricing"],
    icon: (
      <>
        <path d="M4 6h10 M18 6h2 M4 12h4 M12 12h8 M4 18h12 M20 18h0" />
        <circle cx="16" cy="6" r="2" />
        <circle cx="10" cy="12" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
];

// ---- Điện thoại ----

// 4 mục chính và "Thêm" chứa các màn còn lại.
export const mobileTabs: Tab[] = [
  tabs[0],
  { ...tabs[2], label: "Chốt số" },
  tabs[3],
  tabs[4],
  {
    label: "Thêm",
    href: "/more",
    also: ["/rooms", "/reminders", "/reports", "/properties", "/pricing", "/settings"],
    icon: <path d="M4 6h16 M4 12h16 M4 18h16" />,
  },
];
