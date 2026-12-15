import type { MetadataRoute } from "next";
import { PAGE_COLORS } from "@/lib/theme";

/** Thông tin để điện thoại cài web lên màn hình chính và mở như app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Sổ Trọ",
    short_name: "Sổ Trọ",
    description: "Quản lý nhà trọ",
    lang: "vi",
    start_url: "/",
    display: "standalone",
    background_color: PAGE_COLORS.light,
    theme_color: PAGE_COLORS.light,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      // Android tự cắt góc bản này nên nền phủ kín, chữ nằm giữa.
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
