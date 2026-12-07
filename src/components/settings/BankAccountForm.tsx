"use client";

import { useState } from "react";
import { Field, Notice } from "@/components/ui/form";
import { SelectField } from "@/components/ui/inputs";
import { Button } from "@/components/ui/layout";
import { Modal, ModalActions } from "@/components/ui/Modal";
import { useSubmit } from "@/components/ui/useSubmit";
import {
  banks,
  createBankAccount,
  deleteBankAccount,
  updateBankAccount,
  type BankAccount,
} from "@/lib/bankAccounts";

/** Hộp thoại thêm tài khoản nhận tiền, hoặc sửa khi có `account`. */
export function BankAccountForm({
  account,
  onDone,
  onCancel,
}: {
  account: BankAccount | null;
  onDone: () => Promise<void>;
  onCancel: () => void;
}) {
  // ---- State ----
  const [bankBin, setBankBin] = useState(account?.bankBin ?? "");
  const [accountNumber, setAccountNumber] = useState(account?.accountNumber ?? "");
  const [accountName, setAccountName] = useState(account?.accountName ?? "");
  const [missing, setMissing] = useState(false);
  const { loading, error, run } = useSubmit();

  const errorWhenEmpty = (value: string) => (missing && !value.trim() ? "Vui lòng nhập mục này." : undefined);

  // ---- Gửi form ----
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const bank = banks.find((b) => b.bin === bankBin);
    setMissing(true);
    if (!bank || !accountNumber.trim() || !accountName.trim()) return;

    const input = { bankBin, bankName: bank.name, accountNumber, accountName };
    run(async () => {
      if (account) await updateBankAccount(account.id, input);
      else await createBankAccount(input);
      await onDone();
    });
  }

  // ---- Xóa ----
  function remove(target: BankAccount) {
    if (!window.confirm(`Xóa tài khoản ${target.bankName} ${target.accountNumber}?`)) return;
    run(async () => {
      await deleteBankAccount(target.id);
      await onDone();
    });
  }

  return (
    <Modal title={account ? "Sửa tài khoản nhận tiền" : "Thêm tài khoản nhận tiền"} onClose={onCancel}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        {error && <Notice tone="error">{error.message}</Notice>}

        {/* Các ô nhập */}
        <SelectField label="Ngân hàng" value={bankBin} onChange={(e) => setBankBin(e.target.value)} error={errorWhenEmpty(bankBin)}>
          <option value="">Chọn ngân hàng</option>
          {banks.map((bank) => (
            <option key={bank.bin} value={bank.bin}>
              {bank.name}
            </option>
          ))}
        </SelectField>
        <Field
          label="Số tài khoản"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9A-Za-z]/g, ""))}
          maxLength={30}
          error={errorWhenEmpty(accountNumber)}
        />
        <Field
          label="Tên chủ tài khoản"
          value={accountName}
          onChange={(e) => setAccountName(e.target.value.toUpperCase())}
          maxLength={100}
          placeholder="NGUYEN VAN AN"
          error={errorWhenEmpty(accountName)}
        />

        {/* Nút xóa, hủy, lưu */}
        <ModalActions
          loading={loading}
          submitLabel="Lưu tài khoản"
          onCancel={onCancel}
          extra={
            account && (
              <Button variant="danger" disabled={loading} onClick={() => remove(account)}>
                Xóa
              </Button>
            )
          }
        />
      </form>
    </Modal>
  );
}
