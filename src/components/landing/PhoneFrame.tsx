/** Khung điện thoại bọc ảnh minh họa màn hình. Chỉ để trang trí nên ẩn với trình đọc màn hình. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mx-auto w-full max-w-85 rounded-[44px] border-8 border-ink/90 bg-surface p-1 shadow-2xl shadow-primary/10"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-4 rounded-[34px] bg-page px-4 pb-6 pt-8">{children}</div>
    </div>
  );
}
