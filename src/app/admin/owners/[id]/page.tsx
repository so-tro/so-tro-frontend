"use client";

import { useParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";
import { LockOwnerForm } from "@/components/admin/LockOwnerForm";
import { LoginHistory } from "@/components/admin/LoginHistory";
import { OwnerStatusBadge } from "@/components/admin/OwnerStatusBadge";
import { Notice } from "@/components/ui/form";
import { Button, Card, InfoRow, LinkButton, LoadError, PageHeader, StatCard } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { useSubmit } from "@/components/ui/useSubmit";
import { getOwner, lockOwner, resetOwnerPassword, unlockOwner } from "@/lib/admin";
import { formatDateTime, formatDay, formatMoney } from "@/lib/format";

export default function AdminOwnerPage() {
  return (
    // useParams cần Suspense.
    <Suspense fallback={<PageSkeleton />}>
      <OwnerDetail />
    </Suspense>
  );
}

/** Hồ sơ một chủ trọ, các nhà trọ và thao tác hỗ trợ. */
function OwnerDetail() {
  // ---- State ----
  const { id } = useParams<{ id: string }>();
  const [locking, setLocking] = useState(false);
  const [notice, setNotice] = useState("");
  const { loading, error: actionError, run } = useSubmit();

  // ---- Tải dữ liệu ----
  const fetchOwner = useCallback(() => getOwner(id), [id]);
  const { data, error, reload } = useLoad(fetchOwner);

  if (error) return <LoadError message={error.message} onRetry={reload} />;
  if (!data) return <PageSkeleton />;

  const { owner, billing, properties } = data;
  const locked = owner.status === "Locked";
  const month = formatMonth(data.period.slice(0, 7));

  // ---- Xử lý sự kiện ----
  const apply = (action: () => Promise<unknown>, done: string) => {
    setNotice("");
    run(async () => {
      await action();
      await reload();
      setNotice(done);
    });
  };

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title={owner.fullName} subtitle="Chi tiết chủ trọ">
        <LinkButton href="/admin/owners">‹ Danh sách</LinkButton>
      </PageHeader>

      {/* Thông báo */}
      {actionError && <Notice tone="error">{actionError.message}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}

      <div className="grid items-start gap-5 lg:grid-cols-[340px_1fr]">
        {/* Hồ sơ và thao tác */}
        <Card title="Hồ sơ">
          <div>
            <OwnerStatusBadge status={owner.status} />
          </div>
          <dl>
            <InfoRow label="Email" value={owner.email ?? "Chưa có"} />
            <InfoRow label="Số điện thoại" value={owner.phone ?? "Chưa có"} />
            <InfoRow label="Đăng ký" value={formatDay(owner.createdAt)} />
            <InfoRow
              label="Đăng nhập gần nhất"
              value={owner.lastLoginAt ? formatDateTime(owner.lastLoginAt) : "Chưa đăng nhập"}
            />
          </dl>
          <div className="flex flex-wrap gap-2.5">
            {!locked && owner.email && (
              <Button
                disabled={loading}
                onClick={() => {
                  if (window.confirm(`Gửi email đặt lại mật khẩu cho ${owner.email}?`))
                    apply(() => resetOwnerPassword(id), "Đã yêu cầu gửi email đặt lại mật khẩu.");
                }}
              >
                Đặt lại mật khẩu
              </Button>
            )}
            {locked ? (
              <Button variant="soft" disabled={loading} onClick={() => apply(() => unlockOwner(id), "Đã mở khóa.")}>
                Mở khóa
              </Button>
            ) : (
              <Button variant="danger" disabled={loading} onClick={() => setLocking(true)}>
                Khóa tài khoản
              </Button>
            )}
          </div>
        </Card>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Số liệu */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="Nhà trọ" value={owner.properties} note={`${owner.rooms} phòng`} />
            <StatCard label={`Hóa đơn ${month}`} value={billing.invoices} note={`${billing.paidInvoices} đã thu đủ`} />
            <StatCard label="Tiền thu trong tháng" value={formatMoney(billing.collected)} />
          </div>

          {/* Nhà trọ */}
          <Card title="Nhà trọ của chủ trọ">
            {properties.length === 0 ? (
              <p className="text-sm text-muted">Chưa tạo nhà trọ nào.</p>
            ) : (
              <ul>
                {properties.map((property) => (
                  <li key={property.id} className="flex justify-between gap-3 border-t border-line py-3 text-sm">
                    <span className="min-w-0 break-words">
                      <span className="block font-semibold">{property.name}</span>
                      <span className="block text-[13px] text-muted">{property.address}</span>
                    </span>
                    <span className="shrink-0 text-right text-[13px] text-muted">
                      {property.rooms} phòng
                      <br />
                      {property.occupiedRooms} đang thuê
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Lịch sử đăng nhập */}
          <LoginHistory ownerId={id} />
        </div>
      </div>

      {/* Hộp thoại */}
      {locking && (
        <LockOwnerForm
          name={owner.fullName}
          onClose={() => setLocking(false)}
          onSubmit={async (reason) => {
            await lockOwner(id, reason);
            setLocking(false);
            await reload();
            setNotice("Đã khóa tài khoản.");
          }}
        />
      )}
    </>
  );
}
