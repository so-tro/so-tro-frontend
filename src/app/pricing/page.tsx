"use client";

import { useCallback, useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PricingForm } from "@/components/pricing/PricingForm";
import { ServiceFeeSection } from "@/components/pricing/ServiceFeeSection";
import { CurrentProperty } from "@/components/properties/CurrentProperty";
import { LoadError, PageHeader } from "@/components/ui/layout";
import { toApiError, type ApiError } from "@/lib/api";
import { listBankAccounts, type BankAccount } from "@/lib/bankAccounts";
import { getPricing, type Pricing } from "@/lib/pricing";
import type { Property } from "@/lib/properties";

export default function PricingPage() {
  return (
    <AppShell>
      <CurrentProperty emptyHint="cấu hình giá">
        {(property) => <PropertyPricing property={property} />}
      </CurrentProperty>
    </AppShell>
  );
}

/** Giá và phí dịch vụ của một nhà. */
function PropertyPricing({ property }: { property: Property }) {
  // ---- State ----
  /** null: đang tải. */
  const [data, setData] = useState<{ pricing: Pricing; accounts: BankAccount[] } | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      Promise.all([getPricing(property.id), listBankAccounts()]).then(
        ([pricing, accounts]) => {
          setData({ pricing, accounts });
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [property.id],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---- Đang tải hoặc lỗi ----
  if (loadError || !data)
    return (
      <>
        <PageHeader title="Cấu hình giá điện, nước, dịch vụ" subtitle={`Áp dụng cho ${property.name}.`} />
        {loadError ? (
          <LoadError message={loadError.message} onRetry={load} />
        ) : (
          <p className="text-sm text-muted">Đang tải…</p>
        )}
      </>
    );

  return (
    <PricingForm
      propertyId={property.id}
      propertyName={property.name}
      pricing={data.pricing}
      accounts={data.accounts}
      onSaved={(pricing) => setData({ ...data, pricing })}
    >
      {/* Phí dịch vụ */}
      <ServiceFeeSection propertyId={property.id} />
    </PricingForm>
  );
}
