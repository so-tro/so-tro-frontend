// ---- Ô chọn ----

/** Ô chọn từ danh sách, cùng kiểu với Field. */
export function SelectField({
  label,
  error,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold in-data-app:font-medium in-data-app:text-muted">
      {label}
      <select
        {...props}
        className={`w-full rounded-xl border bg-surface px-3 py-3 text-[15px] font-normal text-ink outline-none in-data-app:bg-page focus:border-primary ${
          error ? "border-danger" : "border-line"
        }`}
      >
        {children}
      </select>
      {error && <span className="text-xs font-normal text-danger">{error}</span>}
    </label>
  );
}

/** Nút gạt bật, tắt kèm nhãn. */
export function Switch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-line pt-3 text-[15px]">
      {label}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="relative h-[26px] w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition before:absolute before:left-[3px] before:top-[3px] before:h-5 before:w-5 before:rounded-full before:bg-white before:transition checked:bg-primary checked:before:translate-x-[18px]"
      />
    </label>
  );
}

// ---- Chọn một trong vài cách ----

/** Các thẻ chọn một, xếp ngang trên màn rộng. `content` hiện bên trong thẻ. */
export function OptionCards<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: T;
  options: { value: T; label: string; description: string; disabled?: boolean; content?: React.ReactNode }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
      {options.map((option) => (
        <div
          key={option.value}
          className={`flex min-w-0 flex-col gap-2.5 rounded-xl border-2 p-3.5 ${
            option.value === value ? "border-primary bg-primary-soft" : "border-line"
          } ${option.disabled ? "opacity-50" : ""}`}
        >
          {/* Nút chọn, tên và mô tả */}
          <label className={`flex gap-3 ${option.disabled ? "" : "cursor-pointer"}`}>
            <input
              type="radio"
              name={name}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
              className="mt-1 shrink-0 self-start accent-primary"
            />
            <span>
              <span className="block text-[15px] font-semibold text-ink">{option.label}</span>
              <span className="block text-[13px] font-normal text-muted">{option.description}</span>
            </span>
          </label>

          {/* Nội dung riêng của thẻ */}
          {option.content}
        </div>
      ))}
    </div>
  );
}
