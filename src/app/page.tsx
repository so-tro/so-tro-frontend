import { connection } from "next/server";
import { Suspense } from "react";

const API_URL = process.env.API_URL ?? "http://localhost:5026";

type Health = { status: string; database: boolean };

async function getHealth(): Promise<Health | null> {
  try {
    const res = await fetch(`${API_URL}/api/health`);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function SystemStatus() {
  await connection();
  const health = await getHealth();

  return (
    <ul className="space-y-1">
      <li>Backend: {health ? "đã kết nối" : "không kết nối được"}</li>
      <li>Database: {health?.database ? "đã kết nối" : "không kết nối được"}</li>
    </ul>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">Sổ Trọ</h1>
      <Suspense fallback={<p>Đang kiểm tra kết nối...</p>}>
        <SystemStatus />
      </Suspense>
    </main>
  );
}