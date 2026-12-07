import { api } from "./api";

// Mã BIN dùng cho VietQR. TODO: đối chiếu với danh sách chính thức của NAPAS trước khi làm mã QR.
export const banks = [
  { bin: "970436", name: "Vietcombank" },
  { bin: "970415", name: "VietinBank" },
  { bin: "970418", name: "BIDV" },
  { bin: "970405", name: "Agribank" },
  { bin: "970422", name: "MB Bank" },
  { bin: "970407", name: "Techcombank" },
  { bin: "970416", name: "ACB" },
  { bin: "970432", name: "VPBank" },
  { bin: "970423", name: "TPBank" },
  { bin: "970403", name: "Sacombank" },
  { bin: "970441", name: "VIB" },
  { bin: "970443", name: "SHB" },
  { bin: "970437", name: "HDBank" },
  { bin: "970448", name: "OCB" },
  { bin: "970426", name: "MSB" },
];

export type BankAccountInput = {
  bankBin: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
};

export type BankAccount = BankAccountInput & { id: string };

export const listBankAccounts = () => api<BankAccount[]>("/bank-accounts", { auth: true });

export const createBankAccount = (input: BankAccountInput) =>
  api<BankAccount>("/bank-accounts", { body: input, auth: true });

export const updateBankAccount = (id: string, input: BankAccountInput) =>
  api<BankAccount>(`/bank-accounts/${id}`, { method: "PUT", body: input, auth: true });

export const deleteBankAccount = (id: string) => api(`/bank-accounts/${id}`, { method: "DELETE", auth: true });
