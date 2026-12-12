"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Card, ListRow, LoadError } from "@/components/ui/layout";
import { ListRowsSkeleton } from "@/components/ui/Skeleton";
import { toApiError, type ApiError } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { feeTypeLabels, listServiceFees, type ServiceFee } from "@/lib/pricing";
import { ServiceFeeForm } from "./ServiceFeeForm";

/** Khối "Phí dịch vụ" của một nhà. Mỗi khoản lưu ngay, không chờ nút lưu của trang. */
export function ServiceFeeSection({ propertyId }: { propertyId: string }) {
  // ---- State ----
  /** null: đang tải. */
  const [fees, setFees] = useState<ServiceFee[] | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  /** undefined: đóng hộp thoại. null: thêm mới. */
  const [editing, setEditing] = useState<ServiceFee | null | undefined>(undefined);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      listServiceFees(propertyId).then(
        (list) => {
          setFees(list);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [propertyId],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---- Xử lý sự kiện ----
  async function done() {
    setEditing(undefined);
    await load();
  }

  return (
    <Card title="Phí dịch vụ">
      {loadError && <LoadError message={loadError.message} onRetry={load} />}

      {/* Danh sách khoản phí */}
      {!fees && !loadError && <ListRowsSkeleton />}
      {fees?.length === 0 && <p className="text-sm text-muted">Chưa có khoản phí nào.</p>}
      {fees?.map((fee) => (
        <ListRow
          key={fee.id}
          title={fee.name}
          description={feeTypeLabels[fee.feeType]}
          value={formatMoney(fee.amount)}
          onClick={() => setEditing(fee)}
        />
      ))}

      {/* Thêm khoản phí */}
      <Button variant="soft" className="self-start" onClick={() => setEditing(null)}>
        Thêm khoản phí
      </Button>

      {/* Hộp thoại thêm, sửa */}
      {editing !== undefined && (
        <ServiceFeeForm propertyId={propertyId} fee={editing} onDone={done} onCancel={() => setEditing(undefined)} />
      )}
    </Card>
  );
}
