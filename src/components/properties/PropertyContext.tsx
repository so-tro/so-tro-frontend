"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toApiError, type ApiError } from "@/lib/api";
import { listProperties, type Property } from "@/lib/properties";

// Trình duyệt nhớ nhà đang xem giữa các lần mở.
const STORAGE_KEY = "so-tro.property";

type PropertyState = {
  /** null: đang tải. */
  properties: Property[] | null;
  error: ApiError | null;
  /** Nhà đang xem. null: chưa tải xong hoặc chưa có nhà nào. */
  current: Property | null;
  select: (id: string) => void;
  reload: () => Promise<void>;
};

const PropertyContext = createContext<PropertyState | null>(null);

/** Giữ danh sách nhà trọ và nhà đang xem cho sidebar và các trang. */
export function PropertyProvider({ children }: { children: React.ReactNode }) {
  // ---- State ----
  const [properties, setProperties] = useState<Property[] | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // ---- Tải dữ liệu ----
  const reload = useCallback(
    () =>
      listProperties().then(
        (list) => {
          setProperties(list);
          setSelectedId(localStorage.getItem(STORAGE_KEY));
          setError(null);
        },
        (e) => setError(toApiError(e)),
      ),
    [],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  // ---- Nhà đang xem ----
  const select = useCallback((id: string) => {
    localStorage.setItem(STORAGE_KEY, id);
    setSelectedId(id);
  }, []);

  // Chưa chọn, hoặc nhà đã chọn không còn, thì lấy nhà đầu tiên.
  const current = properties?.find((p) => p.id === selectedId) ?? properties?.[0] ?? null;

  return (
    <PropertyContext.Provider value={{ properties, error, current, select, reload }}>
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertyContext);
  if (!context) throw new Error("useProperties phải nằm trong PropertyProvider");
  return context;
}
