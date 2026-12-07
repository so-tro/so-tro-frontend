"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { useProperties } from "@/components/properties/PropertyContext";
import { PropertyForm } from "@/components/properties/PropertyForm";
import { Notice } from "@/components/ui/form";
import { Button, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import type { Property } from "@/lib/properties";

export default function PropertiesPage() {
  return (
    <AppShell>
      <Properties />
    </AppShell>
  );
}

/** Danh sách nhà trọ và hộp thoại thêm, sửa. */
function Properties() {
  const router = useRouter();
  const { properties, error, current, select, reload } = useProperties();

  // ---- State ----
  /** undefined: đóng hộp thoại. null: thêm mới. */
  const [editing, setEditing] = useState<Property | null | undefined>(undefined);
  const [saved, setSaved] = useState<string | null>(null);

  // ---- Xử lý sự kiện ----
  function edit(property: Property | null) {
    setEditing(property);
    setSaved(null);
  }

  async function onSaved(property: Property) {
    await reload();
    setEditing(undefined);
    setSaved(`Đã lưu "${property.name}".`);
  }

  function open(property: Property) {
    select(property.id);
    router.push("/rooms");
  }

  return (
    <>
      {/* Tiêu đề và nút thêm */}
      <PageHeader
        title="Nhà trọ của tôi"
        subtitle="Một tài khoản quản lý được nhiều nhà trọ, mỗi nhà có tên, địa chỉ và giá riêng."
      >
        <Button variant="primary" onClick={() => edit(null)}>
          Thêm nhà trọ
        </Button>
      </PageHeader>
      {saved && <Notice tone="success">{saved}</Notice>}

      {/* Danh sách nhà trọ */}
      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : properties === null ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : properties.length === 0 ? (
        <EmptyState>Chưa có nhà trọ nào. Bấm “Thêm nhà trọ” để tạo nhà đầu tiên.</EmptyState>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {properties.map((item) => (
            <PropertyCard
              key={item.id}
              property={item}
              viewing={current?.id === item.id}
              onOpen={() => open(item)}
              onEdit={() => edit(item)}
            />
          ))}
        </div>
      )}

      {/* Hộp thoại thêm, sửa */}
      {editing !== undefined && (
        <PropertyForm property={editing} onSaved={onSaved} onCancel={() => setEditing(undefined)} />
      )}
    </>
  );
}
