import { formatMonth } from "@/components/ui/MonthPicker";
import { api } from "./api";
import { formatMoney } from "./format";

// ---- Kiểu dữ liệu ----

export type ReminderChannel = "Zalo" | "Sms" | "Copy";

export type Reminder = {
  invoiceId: string;
  roomCode: string;
  tenantName: string;
  phone: string | null;
  amount: number;
  period: string;
  dueDate: string;
  daysOverdue: number;
  invoiceCode: string | null;
  publicToken: string | null;
  remindCount: number;
  lastRemindedAt: string | null;
  lastChannel: ReminderChannel | null;
};

export type ReminderList = { total: number; reminders: Reminder[] };

export const channelLabels: Record<ReminderChannel, string> = {
  Zalo: "Zalo",
  Sms: "SMS",
  Copy: "chép nội dung",
};

// ---- Gọi API ----

export const listReminders = (propertyId: string) =>
  api<ReminderList>(`/properties/${propertyId}/reminders`, { auth: true });

export const logReminder = (invoiceId: string, channel: ReminderChannel, message: string) =>
  api(`/invoices/${invoiceId}/reminders`, { body: { channel, message }, auth: true });

// ---- Soạn tin ----

/** Mức nhắc theo số ngày quá hạn, giọng rõ dần: chưa quá hạn, 1–4, 5–9, từ 10 ngày. */
export type Tone = "soon" | "polite" | "firm" | "final";

export const toneOf = (daysOverdue: number): Tone =>
  daysOverdue <= 0 ? "soon" : daysOverdue < 5 ? "polite" : daysOverdue < 10 ? "firm" : "final";

/** Tin nhắc có sẵn, chủ trọ sửa được trước khi gửi. `link` là trang hóa đơn có mã QR. */
export function buildMessage(item: Reminder, propertyName: string, link: string | null): string {
  const money = formatMoney(item.amount);
  const due = item.dueDate.split("-").reverse().join("/");
  const pay = link ? ` Xem hóa đơn và quét mã QR thanh toán tại: ${link}` : "";
  const hello = `Chào ${item.tenantName}, đây là chủ nhà trọ ${propertyName}.`;

  switch (toneOf(item.daysOverdue)) {
    case "soon":
      return `${hello} Tiền trọ phòng ${item.roomCode} kỳ ${formatMonth(item.period)} còn ${money}, hạn thanh toán ${due}.${pay} Cảm ơn bạn!`;
    case "polite":
      return `${hello} Phòng ${item.roomCode} còn ${money} chưa thanh toán (hạn ${due}). Bạn sắp xếp thanh toán giúp mình nhé.${pay} Cảm ơn bạn!`;
    case "firm":
      return `${hello} Phòng ${item.roomCode} đã quá hạn ${item.daysOverdue} ngày, còn ${money}. Mình đã nhắc trước đó, bạn vui lòng thanh toán sớm giúp mình.${pay}`;
    case "final":
      return `${hello} Phòng ${item.roomCode} đã quá hạn ${item.daysOverdue} ngày, còn nợ ${money}. Đây là lần nhắc cuối, bạn vui lòng thanh toán hoặc liên hệ trực tiếp với mình sớm.${pay}`;
  }
}

/** Trang hóa đơn công khai của khách. Chỉ dùng trên trình duyệt vì cần địa chỉ trang. */
export const publicLink = (token: string | null) => (token ? `${window.location.origin}/i/${token}` : null);

/** Số điện thoại chỉ giữ chữ số, đầu 0 đổi thành 84 để mở được cuộc trò chuyện Zalo. */
export const zaloUrl = (phone: string) => `https://zalo.me/${phone.replace(/\D/g, "").replace(/^0/, "84")}`;

export const smsUrl = (phone: string, message: string) =>
  `sms:${phone.replace(/[^\d+]/g, "")}?body=${encodeURIComponent(message)}`;
