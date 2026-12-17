"use client";

import { useCallback, useState } from "react";
import { AssignDialog } from "@/components/reconcile/AssignDialog";
import { ConnectionCard } from "@/components/reconcile/ConnectionCard";
import { TransactionList } from "@/components/reconcile/TransactionList";
import { Notice } from "@/components/ui/form";
import { EmptyState, LoadError, PageHeader } from "@/components/ui/layout";
import { Pager } from "@/components/ui/Pager";
import { Segmented } from "@/components/ui/Segmented";
import { CardSkeleton, ListSkeleton, LoadingRegion } from "@/components/ui/Skeleton";
import { useLoad } from "@/components/ui/useLoad";
import { useSubmit } from "@/components/ui/useSubmit";
import {
  assignTransaction,
  getBankFeed,
  ignoreTransaction,
  listBankTransactions,
  rematchTransaction,
  type BankTransaction,
  type TransactionStatus,
} from "@/lib/bankFeed";

const emptyText: Record<TransactionStatus, string> = {
  Pending: "Không có giao dịch nào chờ xử lý.",
  Matched: "Chưa có giao dịch nào được ghi thu tự động.",
  Ignored: "Chưa bỏ qua giao dịch nào.",
};

export default function ReconcilePage() {
  // ---- State ----
  const [tab, setTab] = useState<TransactionStatus>("Pending");
  const [page, setPage] = useState(1);
  /** Giao dịch đang mở hộp thoại gán hóa đơn. */
  const [assigning, setAssigning] = useState<BankTransaction | null>(null);
  const { loading: busy, error: actionError, run } = useSubmit();

  // ---- Tải dữ liệu ----
  const { data: status, error: statusError, reload: reloadStatus } = useLoad(getBankFeed);
  const fetchTransactions = useCallback(() => listBankTransactions(tab, page), [tab, page]);
  const { data, error, reload } = useLoad(fetchTransactions);

  // ---- Xử lý sự kiện ----
  /** Sau mỗi thao tác tải lại cả danh sách lẫn số giao dịch chờ. */
  const refresh = () => Promise.all([reload(), reloadStatus()]);

  function changeTab(next: TransactionStatus) {
    setTab(next);
    setPage(1);
  }

  async function assign(invoiceId?: string, invoiceCode?: string) {
    if (!assigning) return;
    await assignTransaction(assigning.id, invoiceId, invoiceCode);
    setAssigning(null);
    await refresh();
  }

  const act = (action: (id: string) => Promise<unknown>) => (transaction: BankTransaction) =>
    run(async () => {
      await action(transaction.id);
      await refresh();
    });

  const pending = status?.pendingCount ?? 0;

  return (
    <>
      {/* Tiêu đề */}
      <PageHeader title="Đối soát" subtitle="Tiền khách chuyển khoản, tự khớp với hóa đơn theo mã trong nội dung." />

      {/* Kết nối ngân hàng */}
      {statusError ? (
        <LoadError message={statusError.message} onRetry={reloadStatus} />
      ) : !status ? (
        <LoadingRegion>
          <CardSkeleton rows={2} />
        </LoadingRegion>
      ) : (
        <ConnectionCard status={status} onChanged={refresh} />
      )}

      {/* Giao dịch */}
      <Segmented
        value={tab}
        options={[
          { value: "Pending", label: pending > 0 ? `Chờ xử lý (${pending})` : "Chờ xử lý" },
          { value: "Matched", label: "Đã khớp" },
          { value: "Ignored", label: "Đã bỏ qua" },
        ]}
        onChange={changeTab}
      />
      {actionError && <Notice tone="error">{actionError.message}</Notice>}

      {error ? (
        <LoadError message={error.message} onRetry={reload} />
      ) : !data ? (
        <LoadingRegion>
          <ListSkeleton />
        </LoadingRegion>
      ) : data.items.length === 0 ? (
        <EmptyState>{emptyText[tab]}</EmptyState>
      ) : (
        <>
          <TransactionList
            transactions={data.items}
            busy={busy}
            onAssign={setAssigning}
            onIgnore={act(ignoreTransaction)}
            onRematch={act(rematchTransaction)}
          />
          <Pager page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
        </>
      )}

      {/* Hộp thoại gán hóa đơn */}
      {assigning && (
        <AssignDialog transaction={assigning} onSubmit={assign} onClose={() => setAssigning(null)} />
      )}
    </>
  );
}
