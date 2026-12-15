import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { InstallPromptCapture } from "@/components/ui/InstallPromptCapture";
import { ThemeSync } from "@/components/ui/ThemeSync";
import { AuthProvider } from "@/lib/auth";
import { PAGE_COLORS, themeInitScript } from "@/lib/theme";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sổ Trọ",
  description: "Quản lý nhà trọ",
  // iPhone: mở từ màn hình chính thì chạy như app, tên dưới icon là "Sổ Trọ".
  appleWebApp: { capable: true, title: "Sổ Trọ", statusBarStyle: "default" },
};

// Màu thanh trạng thái theo giao diện của thiết bị; chọn cố định thì lib/theme.ts đổi lại.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: PAGE_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: PAGE_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: script đầu trang đặt data-theme trước khi React nạp.
    <html lang="vi" className={`${beVietnamPro.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Áp giao diện đã chọn trước khi vẽ, để không nháy sáng rồi mới tối */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <InstallPromptCapture />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
