import { LandingSection, SectionHeading } from "./SectionHeading";

const questions = [
  {
    q: "Tôi có cần cài ứng dụng không?",
    a: "Không. Sổ Trọ chạy trên trình duyệt của điện thoại và máy tính. Bạn đăng nhập là dùng được, đi từng phòng ghi số bằng điện thoại cũng được.",
  },
  {
    q: "Khách thuê có phải tạo tài khoản không?",
    a: "Không. Mỗi hóa đơn có một link riêng với mã ngẫu nhiên rất dài, không đoán được. Khách mở link là xem được hóa đơn và mã QR.",
  },
  {
    q: "Tôi có nhiều nhà trọ thì sao?",
    a: "Một tài khoản quản lý được nhiều nhà. Mỗi nhà có giá điện nước, phí dịch vụ và tài khoản nhận tiền riêng.",
  },
  {
    q: "Lỡ nhập sai số sau khi đã phát hành hóa đơn?",
    a: "Kỳ đã phát hành được khóa để không ai sửa đè. Bạn thêm khoản điều chỉnh, hoặc hủy hóa đơn rồi tạo lại. Lịch sử vẫn được giữ đầy đủ.",
  },
  {
    q: "Khách trả thiếu hoặc trả làm nhiều lần?",
    a: "Một hóa đơn ghi được nhiều lần thu. Mã QR tự đổi sang số còn lại, và phần còn thiếu tự cộng vào hóa đơn tháng sau.",
  },
  {
    q: "Dữ liệu của tôi có an toàn không?",
    a: "Mật khẩu được mã hóa một chiều, đăng nhập sai nhiều lần sẽ bị khóa tạm. Mỗi chủ trọ chỉ thấy dữ liệu nhà của mình.",
  },
];

/** Các câu hỏi thường gặp, dùng thẻ details nên mở đóng được mà không cần JavaScript. */
export function Faq() {
  return (
    <LandingSection id="hoi-dap" className="bg-surface">
      <SectionHeading center eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
        {questions.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-line bg-page px-5 py-4 open:border-primary/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-lg leading-none text-primary-ink transition group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </LandingSection>
  );
}
