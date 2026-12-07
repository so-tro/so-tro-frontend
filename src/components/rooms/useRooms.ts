"use client";

import { useCallback, useEffect, useState } from "react";
import { toApiError, type ApiError } from "@/lib/api";
import { listRooms, type Room } from "@/lib/rooms";

/** Danh sách phòng của một nhà. `rooms` là null khi đang tải. */
export function useRooms(propertyId: string) {
  const [rooms, setRooms] = useState<Room[] | null>(null);
  const [error, setError] = useState<ApiError | null>(null);

  const reload = useCallback(
    () =>
      listRooms(propertyId).then(
        (list) => {
          setRooms(list);
          setError(null);
        },
        (e) => setError(toApiError(e)),
      ),
    [propertyId],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { rooms, error, reload };
}
