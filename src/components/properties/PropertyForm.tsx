"use client";

import { useState } from "react";
import { Field, Notice, SubmitButton } from "@/components/ui/form";
import { SidePanel } from "@/components/ui/layout";
import { ApiError, toApiError } from "@/lib/api";
import { createProperty, updateProperty, type Property, type PropertyInput } from "@/lib/properties";

// ---- Cấu hình ô nhập ----

const fields: { key: keyof PropertyInput; label: string; placeholder: string; maxLength: number }[] = [
  { key: "name", label: "Tên nhà trọ (tự đặt)", placeholder: "Nhà trọ Hoa Sen", maxLength: 100 },
  { key: "province", label: "Tỉnh / Thành phố", placeholder: "Hà Nội", maxLength: 100 },
  { key: "ward", label: "Phường / Xã", placeholder: "Cầu Giấy", maxLength: 100 },
  { key: "addressLine", label: "Số nhà, ngõ, đường", placeholder: "Số 12, ngõ 5", maxLength: 200 },
];

const empty: PropertyInput = { name: "", province: "", ward: "", addressLine: "" };

/** Form thêm nhà trọ mới, hoặc sửa khi có `property`. */
export function PropertyForm({
  property,
  onSaved,
  onCancel,
}: {
  property: Property | null;
  onSaved: (property: Property) => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [form, setForm] = useState<PropertyInput>(property ?? empty);
  const [errors, setErrors] = useState<Partial<Record<keyof PropertyInput, string>>>({});
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(false);
  // ---- Gửi form ----
  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const missing = Object.fromEntries(
      fields.filter((f) => !form[f.key].trim()).map((f) => [f.key, "Vui lòng nhập mục này."]),
    );
    setErrors(missing);
    if (Object.keys(missing).length > 0) return;

    setLoading(true);
    try {
      const result = property ? await updateProperty(property.id, form) : await createProperty(form);
      setForm(empty);
      await onSaved(result);
    } catch (e) {
      const apiError = toApiError(e);
      if (apiError.code === "property_name_taken") setErrors({ name: apiError.message });
      else setError(apiError);
    } finally {
      setLoading(false);
    }
  }

  return (
    // Chỉ cuộn tới khi đang sửa, để trang không tự cuộn lúc mới mở.
    <SidePanel title={property ? "Sửa nhà trọ" : "Thêm nhà trọ mới"} scroll={property !== null}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}
        {/* Các ô nhập */}
        {fields.map((f) => (
          <Field
            key={f.key}
            label={f.label}
            placeholder={f.placeholder}
            maxLength={f.maxLength}
            value={form[f.key]}
            onChange={(e) => setForm((current) => ({ ...current, [f.key]: e.target.value }))}
            error={errors[f.key]}
            required
          />
        ))}

        {/* Nút gửi, hủy */}
        <SubmitButton loading={loading}>{property ? "Lưu thay đổi" : "Tạo nhà trọ"}</SubmitButton>
        {property && (
          <button type="button" onClick={onCancel} className="text-sm font-semibold text-muted">
            Hủy
          </button>
        )}
      </form>
    </SidePanel>
  );
}
