"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { InvoiceLines } from "@/components/invoices/InvoiceLines";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { useProperties } from "@/components/properties/PropertyContext";
import { evaluate, kindsOf, meterKey, meterOf, toDrafts, toInput, type Drafts } from "@/components/readings/draft";
import { DepositSettlement } from "@/components/rooms/DepositSettlement";
import { FinalReadings } from "@/components/rooms/FinalReadings";
import { useRooms } from "@/components/rooms/useRooms";
import { Field, Notice } from "@/components/ui/form";
import { Button, Card, EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { formatMonth } from "@/components/ui/MonthPicker";
import { useSubmit } from "@/components/ui/useSubmit";
import { toApiError, type ApiError } from "@/lib/api";
import { formatDate, today } from "@/lib/format";
import type { Property } from "@/lib/properties";
import { getReadings, type ReadingSheet } from "@/lib/readings";
import { checkout, previewCheckout, type CheckoutInput, type CheckoutResult, type Room } from "@/lib/rooms";

export default function CheckoutPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="trả phòng">
        {(property) => (
          // useParams cần Suspense.
          <Suspense>
            <FindRoom property={property} />
          </Suspense>
        )}
      </CurrentProperty>
    </AppShell>
  );
}

/** Tìm phòng theo địa chỉ trang, chỉ phòng đang có khách mới trả được. */
function FindRoom({ property }: { property: Property }) {
  const { roomId } = useParams<{ roomId: string }>();
  const { rooms, error, reload } = useRooms(property.id);

  if (error) return <LoadError message={error.message} onRetry={reload} />;
  if (!rooms) return <p className="text-sm text-muted">Đang tải…</p>;

  const room = rooms.find((item) => item.id === roomId);
  return room?.tenancy ? (
    <CheckoutSteps property={property} room={room} />
  ) : (
    <EmptyState>
      Phòng này không có khách đang thuê trong nhà đang xem.{" "}
      <Link href="/rooms" className="font-semibold underline">
        Về danh sách phòng
      </Link>
    </EmptyState>
  );
}

/** Ba bước trả phòng: chốt số, xem hóa đơn cuối, chia cọc. */
function CheckoutSteps({ property, room }: { property: Property; room: Room }) {
  const router = useRouter();
  const { reload: reloadProperties } = useProperties();
  const tenancy = room.tenancy!;

  // ---- State ----
  const [endDate, setEndDate] = useState(today());
  const [skipInvoice, setSkipInvoice] = useState(false);
  const [sheet, setSheet] = useState<ReadingSheet | null>(null);
  const [drafts, setDrafts] = useState<Drafts>({});
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  /** null: chưa tính, hoặc vừa sửa số liệu. */
  const [preview, setPreview] = useState<CheckoutResult | null>(null);
  const { loading, error, run } = useSubmit();
  const month = endDate.slice(0, 7);

  // ---- Tải số của tháng trả phòng ----
  useEffect(() => {
    if (!month) return;
    getReadings(property.id, month).then(
      (result) => {
        setSheet(result);
        setDrafts(toDrafts(result));
        setLoadError(null);
      },
      (e) => setLoadError(toApiError(e)),
    );
  }, [property.id, month]);

  // ---- Số liệu gửi lên ----
  const ready = sheet?.period === `${month}-01`;
  const row = ready ? sheet.rooms.find((item) => item.roomId === room.id) : undefined;
  const kinds = ready ? kindsOf(sheet) : [];
  const meters = row && !row.locked && !skipInvoice ? kinds : [];
  const complete = meters.every((kind) => {
    const draft = drafts[meterKey(room.id, kind)];
    return draft.current.trim() !== "" && !evaluate(draft, meterOf(row!, kind)).error;
  });

  const input = (deposit: { depositDeducted: number; depositRefund: number; note: string }): CheckoutInput => ({
    endDate,
    skipInvoice,
    readings: meters.map((kind) => toInput(room.id, kind, drafts[meterKey(room.id, kind)])),
    ...deposit,
  });

  // ---- Xử lý sự kiện ----
  const calculate = () =>
    run(async () => {
      setPreview(await previewCheckout(tenancy.tenantId, input({ depositDeducted: 0, depositRefund: 0, note: "" })));
    });

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader
        title={`Trả phòng ${room.code}`}
        subtitle={`${tenancy.fullName} · ${property.name} · vào từ ${formatDate(tenancy.startDate)}`}
      >
        <Link href="/rooms" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold">
          Hủy
        </Link>
      </PageHeader>
      {error && <Notice tone="error">{error.message}</Notice>}

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_380px]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Bước 1: ngày đi và số cuối */}
          <Card title="Ngày trả và số điện nước cuối">
            <Field
              label="Ngày trả phòng"
              type="date"
              min={tenancy.startDate}
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setPreview(null);
              }}
              hint="Tiền tính tròn tháng, không chia theo ngày."
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={skipInvoice}
                onChange={(e) => {
                  setSkipInvoice(e.target.checked);
                  setPreview(null);
                }}
              />
              Không lập hóa đơn cuối
            </label>

            {loadError ? (
              <Notice tone="error">{loadError.message}</Notice>
            ) : skipInvoice ? null : !ready ? (
              <p className="text-sm text-muted">Đang tải…</p>
            ) : sheet.billingNotice ? (
              <Notice tone="warn">{sheet.billingNotice}</Notice>
            ) : row ? (
              <>
                {row.locked && <Notice tone="warn">Tháng {formatMonth(month)} đã phát hành hóa đơn, dùng luôn hóa đơn đó.</Notice>}
                <FinalReadings
                  row={row}
                  kinds={kinds}
                  drafts={drafts}
                  onChange={(key, draft) => {
                    setDrafts((current) => ({ ...current, [key]: draft }));
                    setPreview(null);
                  }}
                />
              </>
            ) : null}

            <Button variant="primary" disabled={loading || !endDate || !complete} onClick={calculate}>
              Tính tiền trả phòng
            </Button>
          </Card>

          {/* Bước 2: hóa đơn cuối */}
          {preview?.warning && <Notice tone="warn">{preview.warning}</Notice>}
          {preview?.invoice && (
            <Card title={`Hóa đơn cuối kỳ ${formatMonth(preview.invoice.period)}`}>
              <InvoiceLines
                lines={preview.invoice.lines}
                total={preview.invoice.total}
                paid={preview.invoice.paidAmount}
              />
            </Card>
          )}
        </div>

        {/* Bước 3: cọc và xác nhận */}
        {preview && (
          <DepositSettlement
            preview={preview}
            onConfirm={async (deposit) => {
              const result = await checkout(tenancy.tenantId, input(deposit));
              await reloadProperties();
              router.replace(result.invoice ? `/invoices/${result.invoice.id}` : "/rooms");
            }}
          />
        )}
      </div>
    </>
  );
}
