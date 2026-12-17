// TẠM THỜI: dữ liệu giả cho trang Đối soát, để xem giao diện khi backend chưa chạy.
// Giữ trong bộ nhớ: tải lại trang là quay về dữ liệu ban đầu. Bỏ file này khi dùng API thật.
import type { Page } from "./admin";
import type {
  BankFeedConnection,
  BankFeedStatus,
  BankTransaction,
  InvoiceBrief,
  TransactionStatus,
} from "./bankFeed";

// ---- Dữ liệu ban đầu ----

const invoice = (code: string, roomCode: string, tenantName: string, period: string, remaining: number): InvoiceBrief => ({
  id: `inv-${code}`,
  code,
  roomCode,
  tenantName,
  period,
  remaining,
});

const inv101 = invoice("NT1226P101K7QM", "101", "Anh Tuấn", "2026-12-01", 3_250_000);
const inv102 = invoice("NT1226P102X4HT", "102", "Chị Mai", "2026-12-01", 2_000_000);
const inv103 = invoice("NT1226P103M9RW", "103", "Anh Hùng", "2026-12-01", 2_000_000);

/** Mốc thời gian cách hiện tại `hours` giờ. */
const ago = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

const transactions: BankTransaction[] = [
  {
    id: "tx-1",
    amount: 2_000_000,
    content: "tien phong thang 12",
    transferredAt: ago(2),
    status: "Pending",
    reason: "NoCode",
    invoice: null,
    suggestions: [inv102, inv103],
  },
  {
    id: "tx-2",
    amount: 4_500_000,
    content: "NT1226P101K7QM NT1226P102X4HT",
    transferredAt: ago(20),
    status: "Pending",
    reason: "Ambiguous",
    invoice: null,
    suggestions: [],
  },
  {
    id: "tx-3",
    amount: 3_250_000,
    content: "NGUYEN VAN AN NT1226P104B8CD",
    transferredAt: ago(30),
    status: "Pending",
    reason: "NotPayable",
    invoice: null,
    suggestions: [],
  },
  {
    id: "tx-4",
    amount: 3_250_000,
    content: "NGUYEN VAN AN chuyen tien NT1226P101K7QM",
    transferredAt: ago(5),
    status: "Matched",
    reason: null,
    invoice: { ...inv101, remaining: 0 },
    suggestions: [],
  },
  {
    id: "tx-5",
    amount: 1_500_000,
    content: "NT1126P105Q2LF thanh toan thang 11",
    transferredAt: ago(80),
    status: "Matched",
    reason: null,
    invoice: invoice("NT1126P105Q2LF", "105", "Chị Lan", "2026-11-01", 0),
    suggestions: [],
  },
  {
    id: "tx-6",
    amount: 800_000,
    content: "rut tien",
    transferredAt: ago(48),
    status: "Ignored",
    reason: "Outgoing",
    invoice: null,
    suggestions: [],
  },
  {
    id: "tx-7",
    amount: 300_000,
    content: "chuyen nham",
    transferredAt: ago(60),
    status: "Ignored",
    reason: "Manual",
    invoice: null,
    suggestions: [],
  },
];

let connected = true;
const lastReceivedAt: string | null = ago(2);

// ---- Giả lập API ----

/** Chờ một chút cho giống gọi mạng thật. */
const delay = () => new Promise((resolve) => setTimeout(resolve, 250));

export async function mockGetBankFeed(): Promise<BankFeedStatus> {
  await delay();
  return {
    connected,
    integrationId: connected ? "11111111-2222-3333-4444-555555555555" : null,
    provider: connected ? "SePay" : null,
    lastReceivedAt,
    pendingCount: transactions.filter((t) => t.status === "Pending").length,
  };
}

export async function mockConnectBankFeed(): Promise<BankFeedConnection> {
  await delay();
  connected = true;
  return {
    integrationId: "11111111-2222-3333-4444-555555555555",
    provider: "SePay",
    secret: "demo-khoa-gia-chi-de-xem-giao-dien-0123456789",
  };
}

export async function mockDisconnectBankFeed(): Promise<void> {
  await delay();
  connected = false;
}

export async function mockListBankTransactions(status: TransactionStatus, page: number): Promise<Page<BankTransaction>> {
  await delay();
  const items = transactions.filter((t) => t.status === status);
  return { items: items.slice((page - 1) * 20, page * 20), total: items.length, page, pageSize: 20 };
}

/** Sửa một giao dịch tại chỗ rồi trả bản mới. */
function update(id: string, change: Partial<BankTransaction>): BankTransaction {
  const index = transactions.findIndex((t) => t.id === id);
  transactions[index] = { ...transactions[index], ...change };
  return transactions[index];
}

export async function mockAssignTransaction(id: string, invoiceId?: string, invoiceCode?: string): Promise<BankTransaction> {
  await delay();
  const known = [inv101, inv102, inv103].find((i) => i.id === invoiceId || i.code === invoiceCode?.toUpperCase());
  const target = known ?? invoice(invoiceCode?.toUpperCase() ?? "NT0000P000ZZZZ", "999", "Khách thử", "2026-12-01", 0);
  const amount = transactions.find((t) => t.id === id)?.amount ?? 0;
  return update(id, {
    status: "Matched",
    reason: null,
    invoice: { ...target, remaining: Math.max(0, target.remaining - amount) },
    suggestions: [],
  });
}

export async function mockIgnoreTransaction(id: string): Promise<BankTransaction> {
  await delay();
  return update(id, { status: "Ignored", reason: "Manual", suggestions: [] });
}

// Giao dịch giả không có hóa đơn mới nên đối soát lại vẫn chưa khớp.
export async function mockRematchTransaction(id: string): Promise<BankTransaction> {
  await delay();
  return transactions.find((t) => t.id === id)!;
}
