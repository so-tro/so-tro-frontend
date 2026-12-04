"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { useProperties } from "@/components/properties/PropertyContext";
import { PropertyForm } from "@/components/properties/PropertyForm";
import { Notice } from "@/components/ui/form";
import { EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import type { Property } from "@/lib/properties";

export default function PropertiesPage() {
  return (
    <AppShell>
      <Properties />
    </AppShell>
  );
}

/** Danh sách nhà trọ và form thêm, sửa. */
function Properties() {
  const router = useRouter();
  const { properties, error, current, select, reload } = useProperties();

  // ---- State ----
  /** null: form đang ở chế độ thêm mới. */
  const [editing, setEditing] = useState<Property | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  // ---- Xử lý sự kiện ----
  async function onSaved(property: Property) {
    setSaved(`Đã lưu "${property.name}".`);
    setEditing(null);
    await reload();
  }

  function open(property: Property) {
    select(property.id);
    router.push("/rooms");
  }

  return (
    <>
      <PageHeader title="Nhà trọ của tôi" subtitle="Một tài khoản quản lý được nhiều nhà trọ." />
      {saved && <Notice tone="success">{saved}</Notice>}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        {/* Danh sách nhà trọ */}
        <div className="grid min-w-0 flex-1 gap-5 xl:grid-cols-2">
          {error ? (
            <LoadError message={error.message} onRetry={reload} />
          ) : properties === null ? (
            <p className="text-sm text-muted">Đang tải…</p>
          ) : properties.length === 0 ? (
            <EmptyState>Chưa có nhà trọ nào. Điền form để thêm nhà đầu tiên.</EmptyState>
          ) : (
            properties.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                selected={editing?.id === item.id}
                viewing={current?.id === item.id}
                onOpen={() => open(item)}
                onEdit={() => {
                  setEditing(item);
                  setSaved(null);
                }}
              />
            ))
          )}
        </div>

        {/* Form thêm, sửa. key đổi thì form được tạo lại với dữ liệu của nhà đang sửa. */}
        <PropertyForm
          key={editing?.id ?? "new"}
          property={editing}
          onSaved={onSaved}
          onCancel={() => setEditing(null)}
        />
      </div>
    </>
  );
}
