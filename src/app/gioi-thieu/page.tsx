import type { Metadata } from "next";
import { Audience } from "@/components/landing/Audience";
import { BeforeAfter } from "@/components/landing/BeforeAfter";
import { CallToAction } from "@/components/landing/CallToAction";
import { Comparison } from "@/components/landing/Comparison";
import { ElectricityCalculator } from "@/components/landing/ElectricityCalculator";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { InvoiceShowcase } from "@/components/landing/InvoiceShowcase";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { ReadingShowcase } from "@/components/landing/ReadingShowcase";
import { Roadmap } from "@/components/landing/Roadmap";
import { StatsBand } from "@/components/landing/StatsBand";
import { Steps } from "@/components/landing/Steps";
import { Trust } from "@/components/landing/Trust";

const description =
  "Chốt số điện nước, phát hành hóa đơn cả tòa bằng một nút, khách quét VietQR là trả đúng số tiền. Quản lý thu tiền nhà trọ ngay trên điện thoại.";

export const metadata: Metadata = {
  title: "Sổ Trọ · Thu tiền nhà trọ gọn như ghi một trang sổ",
  description,
  openGraph: {
    title: "Sổ Trọ · Thu tiền nhà trọ gọn như ghi một trang sổ",
    description,
    locale: "vi_VN",
    type: "website",
  },
};

/**
 * Trang giới thiệu Sổ Trọ cho khách chưa đăng nhập. Trang tĩnh, không gọi API.
 * Các khối xếp xen kẽ nền page / surface để người đọc thấy rõ ranh giới.
 */
export default function LandingPage() {
  return (
    <div id="dau-trang" className="flex flex-1 flex-col">
      <LandingHeader />
      <main className="flex-1">
        {/* Mở đầu */}
        <Hero />
        <StatsBand />

        {/* Vấn đề và người dùng */}
        <BeforeAfter />
        <Audience />

        {/* Sản phẩm làm gì */}
        <Steps />
        <ReadingShowcase />
        <Features />
        <InvoiceShowcase />
        <ElectricityCalculator />

        {/* Vì sao tin dùng */}
        <Comparison />
        <Trust />
        <Roadmap />

        {/* Giải đáp và kêu gọi */}
        <Faq />
        <CallToAction />
      </main>
      <LandingFooter />
    </div>
  );
}
