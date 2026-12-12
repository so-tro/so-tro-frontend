"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Card, ListRow, LoadError } from "@/components/ui/layout";
import { ListRowsSkeleton } from "@/components/ui/Skeleton";
import { toApiError, type ApiError } from "@/lib/api";
import { listBankAccounts, type BankAccount } from "@/lib/bankAccounts";
import { BankAccountForm } from "./BankAccountForm";

/** Khối "Tài khoản nhận tiền": danh sách, thêm, sửa, xóa. */
export function BankAccountSection() {
  // ---- State ----
  /** null: đang tải. */
  const [accounts, setAccounts] = useState<BankAccount[] | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  /** undefined: đóng hộp thoại. null: thêm mới. */
  const [editing, setEditing] = useState<BankAccount | null | undefined>(undefined);

  // ---- Tải dữ liệu ----
  const load = useCallback(
    () =>
      listBankAccounts().then(
        (list) => {
          setAccounts(list);
          setLoadError(null);
        },
        (e) => setLoadError(toApiError(e)),
      ),
    [],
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
    <Card title="Tài khoản nhận tiền">
      {loadError && <LoadError message={loadError.message} onRetry={load} />}

      {/* Danh sách tài khoản */}
      {!accounts && !loadError && <ListRowsSkeleton />}
      {accounts?.length === 0 && <p className="text-sm text-muted">Chưa có tài khoản nào.</p>}
      {accounts?.map((account) => (
        <ListRow
          key={account.id}
          title={`${account.bankName} · ${account.accountNumber}`}
          description={account.accountName}
          onClick={() => setEditing(account)}
        />
      ))}

      {/* Thêm tài khoản */}
      <Button variant="soft" className="self-start" onClick={() => setEditing(null)}>
        Thêm tài khoản
      </Button>

      {/* Hộp thoại thêm, sửa */}
      {editing !== undefined && (
        <BankAccountForm account={editing} onDone={done} onCancel={() => setEditing(undefined)} />
      )}
    </Card>
  );
}
