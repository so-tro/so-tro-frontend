import Link from "next/link";
import { Field } from "@/components/ui/form";
import { SelectField, Switch } from "@/components/ui/inputs";
import { Card } from "@/components/ui/layout";
import type { BankAccount } from "@/lib/bankAccounts";
import type { PricingInput } from "@/lib/pricing";

/** Tùy chọn hóa đơn: kỳ áp dụng, hạn thanh toán, tài khoản nhận tiền, VAT, làm tròn. */
export function BillingSection({
  value,
  accounts,
  minPeriod,
  onChange,
}: {
  value: PricingInput;
  /** Kỳ đã lưu gần nhất (yyyy-mm), không chọn lùi hơn. */
  minPeriod?: string;
  accounts: BankAccount[];
  onChange: (value: Partial<PricingInput>) => void;
}) {
  const vat = value.vatPercent;

  return (
    <Card title="Tùy chọn">
      <div className="grid gap-3 lg:grid-cols-3 lg:items-start">
        {/* Kỳ áp dụng */}
        <Field
          label="Áp dụng từ kỳ"
          type="month"
          value={value.effectiveFrom.slice(0, 7)}
          min={minPeriod}
          onChange={(e) => onChange({ effectiveFrom: e.target.value ? `${e.target.value}-01` : "" })}
        />

        {/* Hạn thanh toán */}
        <Field
          label="Hạn thanh toán mỗi tháng (ngày)"
          inputMode="numeric"
          value={value.invoiceDueDay || ""}
          onChange={(e) => onChange({ invoiceDueDay: Math.min(Number(e.target.value.replace(/\D/g, "")), 28) })}
          hint="Từ ngày 1 đến ngày 28"
        />

        {/* Tài khoản nhận tiền */}
        <SelectField
          label="Tài khoản nhận tiền"
          value={value.bankAccountId ?? ""}
          onChange={(e) => onChange({ bankAccountId: e.target.value || null })}
        >
          <option value="">Chưa chọn</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.bankName} · {account.accountNumber}
            </option>
          ))}
        </SelectField>
      </div>
      {accounts.length === 0 && (
        <Link href="/settings" className="text-sm font-semibold text-primary-ink">
          Thêm tài khoản ở trang Cài đặt
        </Link>
      )}

      {/* VAT: -1 là đang bật nhưng chưa nhập số */}
      <Switch
        label="Cộng VAT vào tiền điện"
        checked={vat !== 0}
        onChange={(checked) => onChange({ vatPercent: checked ? -1 : 0 })}
      />
      {vat !== 0 && (
        <Field
          label="Mức VAT (%)"
          inputMode="numeric"
          value={vat > 0 ? vat : ""}
          onChange={(e) => onChange({ vatPercent: Math.min(Number(e.target.value.replace(/\D/g, "")), 100) || -1 })}
        />
      )}

      {/* Làm tròn */}
      <Switch
        label="Làm tròn hóa đơn đến 1.000đ"
        checked={value.roundToThousand}
        onChange={(roundToThousand) => onChange({ roundToThousand })}
      />
    </Card>
  );
}
