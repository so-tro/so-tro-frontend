import { AlertIcon, CheckIcon } from "@/components/ui/form";
import { LandingSection, SectionHeading } from "./SectionHeading";

const pairs = [
  ["Cầm sổ đi từng phòng ghi số, về nhà bấm máy tính", "Nhập số trên điện thoại, tiền điện nước tự tính ngay"],
  ["Nhắn tin từng phòng, gõ lại số tài khoản mỗi tháng", "Phát hành cả tòa một lần, mỗi phòng một link kèm QR"],
  ["Khách chuyển thiếu, chuyển nhầm nội dung, khó dò", "QR điền sẵn đúng số tiền và mã hóa đơn"],
  ["Quên ai còn nợ, nợ từ tháng nào", "Tiền còn thiếu tự cộng vào hóa đơn tháng sau"],
];

/** So sánh cuối tháng khi ghi sổ tay và khi dùng Sổ Trọ. */
export function BeforeAfter() {
  return (
    <LandingSection className="bg-surface">
      <SectionHeading
        center
        eyebrow="Cuối tháng của chủ trọ"
        title="Bớt một buổi tối ngồi dò sổ"
        description="Những việc lặp lại mỗi tháng, Sổ Trọ làm thay. Bạn chỉ còn việc ghi số và nhận tiền."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {/* Cột trước */}
        <div className="flex flex-col gap-3 rounded-3xl border border-line bg-page p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Ghi sổ tay</h3>
          {pairs.map(([before]) => (
            <p key={before} className="flex gap-3 text-[15px] leading-relaxed text-muted">
              <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
              {before}
            </p>
          ))}
        </div>

        {/* Cột sau */}
        <div className="flex flex-col gap-3 rounded-3xl border-2 border-primary/30 bg-primary-soft/50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-ink">Với Sổ Trọ</h3>
          {pairs.map(([, after]) => (
            <p key={after} className="flex gap-3 text-[15px] font-medium leading-relaxed">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              {after}
            </p>
          ))}
        </div>
      </div>
    </LandingSection>
  );
}
