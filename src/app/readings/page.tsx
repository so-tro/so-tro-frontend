"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { ReadingForm } from "@/components/readings/ReadingForm";
import { EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { toApiError, type ApiError } from "@/lib/api";
import type { Property } from "@/lib/properties";
import { getReadings, type ReadingSheet } from "@/lib/readings";

export default function ReadingsPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="chốt số">{(property) => <PropertyReadings property={property} />}</CurrentProperty>
    </AppShell>
  );
}

/** Tháng hiện tại của máy, dạng yyyy-mm. */
function thisMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** Chốt số của một nhà theo từng kỳ. */
function PropertyReadings({ property }: { property: Property }) {
  // ---- State ----
  const [month, setMonth] = useState(thisMonth);
  /** null: đang tải. */
  const [sheet, setSheet] = useState<ReadingSheet | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  const dirty = useRef(false);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      getReadings(property.id, month).then(
        (data) => {
          setSheet(data);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [property.id, month],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---- Xử lý sự kiện ----
  function changeMonth(next: string) {
    if (!next || next === month) return;
    if (dirty.current && !window.confirm("Số vừa nhập chưa lưu sẽ mất. Vẫn chuyển kỳ?")) return;
    dirty.current = false;
    setSheet(null);
    setMonth(next);
  }

  // ---- Giao diện ----
  const subtitle = `${property.name} · Số cũ lấy từ kỳ trước, kỳ đầu tiên nhập tay.`;
  const monthPicker = (
    <input
      type="month"
      aria-label="Kỳ chốt số"
      value={month}
      max={thisMonth()}
      onChange={(e) => changeMonth(e.target.value)}
      className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm font-semibold"
    />
  );

  // Kỳ đang tải có thể khác kỳ của dữ liệu cũ, nên so lại trước khi hiện.
  const ready = !loadError && sheet?.period === `${month}-01`;

  if (ready && sheet.rooms.length > 0)
    return (
      <ReadingForm
        key={month}
        propertyId={property.id}
        month={month}
        sheet={sheet}
        subtitle={subtitle}
        monthPicker={monthPicker}
        onSaved={setSheet}
        onDirtyChange={(value) => (dirty.current = value)}
      />
    );

  return (
    <>
      <PageHeader title="Chốt số điện nước" subtitle={subtitle}>
        {monthPicker}
      </PageHeader>
      {loadError ? (
        <LoadError message={loadError.message} onRetry={load} />
      ) : !ready ? (
        <p className="text-sm text-muted">Đang tải…</p>
      ) : (
        <EmptyState>
          Không có phòng nào thuê trong kỳ này.{" "}
          <Link href="/rooms" className="font-semibold text-primary-ink">
            Thêm khách thuê
          </Link>{" "}
          hoặc chọn kỳ khác.
        </EmptyState>
      )}
    </>
  );
}
