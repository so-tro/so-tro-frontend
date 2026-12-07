"use client";

import { useState } from "react";
import { Notice } from "@/components/ui/form";
import { Button, PageHeader } from "@/components/ui/layout";
import { useSubmit } from "@/components/ui/useSubmit";
import type { BankAccount } from "@/lib/bankAccounts";
import { today } from "@/lib/format";
import { savePricing, type Pricing, type PricingInput } from "@/lib/pricing";
import { BillingSection } from "./BillingSection";
import { ElectricitySection } from "./ElectricitySection";
import { WaterSection } from "./WaterSection";

// Giá trị ban đầu: bản đã lưu, hoặc mặc định khi nhà chưa cấu hình.
function initialValue({ config, bankAccountId }: Pricing): PricingInput {
  const thisMonth = `${today().slice(0, 7)}-01`;
  return {
    electricityMode: "Flat",
    electricityPrice: 0,
    vatPercent: 0,
    waterMode: "PerCubicMeter",
    waterPrice: 0,
    waterMinimum: 0,
    invoiceDueDay: 5,
    roundToThousand: false,
    ...config,
    // Không sửa lùi về kỳ trước kỳ đã lưu.
    effectiveFrom: config && config.effectiveFrom > thisMonth ? config.effectiveFrom : thisMonth,
    bankAccountId,
  };
}

/** Cấu hình điện, nước, hóa đơn của một nhà. `children` chèn trước khối tùy chọn, ngoài mọi <form>. */
export function PricingForm({
  propertyId,
  propertyName,
  pricing,
  accounts,
  onSaved,
  children,
}: {
  propertyId: string;
  propertyName: string;
  pricing: Pricing;
  accounts: BankAccount[];
  onSaved: (pricing: Pricing) => void;
  children: React.ReactNode;
}) {
  // ---- State ----
  const [value, setValue] = useState(() => initialValue(pricing));
  const [problem, setProblem] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const { loading, error, run } = useSubmit();

  const change = (part: Partial<PricingInput>) => {
    setValue((current) => ({ ...current, ...part }));
    setSaved(false);
  };

  // ---- Lưu ----
  function validate() {
    if (!value.effectiveFrom) return "Chọn kỳ áp dụng.";
    if (value.electricityMode === "Flat" && !value.electricityPrice) return "Nhập đơn giá điện.";
    if (value.vatPercent < 0) return "Nhập mức VAT hoặc bỏ đánh dấu VAT.";
    if (!value.invoiceDueDay) return "Nhập hạn thanh toán.";
    return null;
  }

  function save() {
    setSaved(false);
    const message = validate();
    setProblem(message);
    if (message) return;

    run(async () => {
      onSaved(await savePricing(propertyId, value));
      setSaved(true);
    });
  }

  const [year, month] = value.effectiveFrom.split("-");
  const period = month ? ` từ kỳ ${month}/${year}` : "";

  return (
    <>
      {/* Tiêu đề và nút lưu */}
      <PageHeader
        title="Cấu hình giá điện, nước, dịch vụ"
        subtitle={`Áp dụng cho ${propertyName}${period}. Hóa đơn đã phát hành không bị đổi.`}
      >
        <Button variant="primary" disabled={loading} onClick={save}>
          {loading ? "Đang lưu…" : "Lưu thay đổi"}
        </Button>
      </PageHeader>

      {/* Kết quả lưu */}
      {problem && <Notice tone="error">{problem}</Notice>}
      {error && <Notice tone="error">{error.message}</Notice>}
      {saved && <Notice tone="success">Đã lưu cấu hình giá.</Notice>}

      {/* Điện, nước */}
      <ElectricitySection
        mode={value.electricityMode}
        price={value.electricityPrice}
        tariff={pricing.tariff}
        onModeChange={(electricityMode) => change({ electricityMode })}
        onPriceChange={(electricityPrice) => change({ electricityPrice })}
      />
      <WaterSection mode={value.waterMode} price={value.waterPrice} minimum={value.waterMinimum} onChange={change} />

      {children}

      {/* Tùy chọn hóa đơn */}
      <BillingSection
        value={value}
        accounts={accounts}
        minPeriod={pricing.config?.effectiveFrom.slice(0, 7)}
        onChange={change}
      />
    </>
  );
}
