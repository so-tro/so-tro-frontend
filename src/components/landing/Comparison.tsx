import { CheckIcon } from "@/components/ui/form";
import { LandingSection, SectionHeading } from "./SectionHeading";

// ---- Nội dung so sánh ----

/** true: có. false: không. Chuỗi: làm được một phần, kèm ghi chú. */
type Cell = boolean | string;

const rows: { label: string; notebook: Cell; excel: Cell; app: Cell }[] = [
  { label: "Tự tính tiền khi nhập số", notebook: false, excel: "Nếu tự lập công thức", app: true },
  { label: "Giá điện bậc thang theo ngày hiệu lực", notebook: false, excel: "Tự sửa khi giá đổi", app: true },
  { label: "Cảnh báo số sai, dùng bất thường", notebook: false, excel: false, app: true },
  { label: "Ghi số ngay tại phòng trên điện thoại", notebook: true, excel: "Khó dùng", app: true },
  { label: "Gửi hóa đơn bằng link cho từng phòng", notebook: false, excel: false, app: true },
  { label: "Mã QR điền sẵn đúng số tiền", notebook: false, excel: false, app: true },
  { label: "Nợ còn lại tự sang tháng sau", notebook: "Chép tay", excel: "Chép tay", app: true },
  { label: "Khóa số liệu sau khi gửi khách", notebook: false, excel: false, app: true },
];

/** Một ô của bảng: dấu tích, gạch ngang, hoặc ghi chú ngắn. */
function Mark({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ok-soft text-ok">
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Có</span>
      </span>
    );
  if (value === false)
    return (
      <span className="text-lg text-muted/60">
        –<span className="sr-only">Không</span>
      </span>
    );
  return <span className="block text-[11px] font-medium leading-snug text-warn sm:text-xs">{value}</span>;
}

/** Bảng so sánh ghi sổ tay, dùng Excel và dùng Sổ Trọ. */
export function Comparison() {
  return (
    <LandingSection id="so-sanh">
      <SectionHeading
        center
        eyebrow="So sánh"
        title="Sổ tay, Excel hay Sổ Trọ?"
        description="Sổ tay và Excel vẫn dùng được. Chỉ là cuối tháng bạn sẽ phải làm thay chúng khá nhiều việc."
      />

      {/* Bảng: trên điện thoại thu hẹp ba cột so sánh để luôn thấy cột Sổ Trọ, không phải cuộn ngang */}
      <div className="overflow-hidden rounded-3xl border border-line bg-surface">
        <table className="w-full table-fixed text-[13px] sm:text-sm">
          <thead>
            <tr className="text-left">
              <th className="p-3 font-semibold text-muted sm:p-5">Việc mỗi tháng</th>
              <th className="w-16 p-2 text-center font-semibold text-muted sm:w-36 sm:p-5">Sổ tay</th>
              <th className="w-16 p-2 text-center font-semibold text-muted sm:w-36 sm:p-5">Excel</th>
              <th className="w-18 bg-primary-soft p-2 text-center font-bold text-primary-ink sm:w-36 sm:p-5">Sổ Trọ</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <td className="p-3 font-medium sm:px-5 sm:py-4">{row.label}</td>
                <td className="p-2 text-center sm:p-4">
                  <Mark value={row.notebook} />
                </td>
                <td className="p-2 text-center sm:p-4">
                  <Mark value={row.excel} />
                </td>
                <td className="bg-primary-soft/50 p-2 text-center sm:p-4">
                  <Mark value={row.app} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LandingSection>
  );
}
