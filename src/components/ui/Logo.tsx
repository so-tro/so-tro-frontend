/** Logo Sổ Trọ: ô chữ S và tên. `inverted` dùng trên nền xanh. */
export function Logo({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 text-[17px] font-bold ${className}`}>
      <span
        className={`flex h-[34px] w-[34px] items-center justify-center rounded-[10px] ${
          inverted ? "bg-white text-[#2563EB]" : "bg-primary text-white"
        }`}
      >
        S
      </span>
      Sổ Trọ
    </span>
  );
}
