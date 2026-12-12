import type { Room } from "@/lib/rooms";

/** Sơ đồ phòng theo tầng, màu theo trạng thái. */
export function RoomGrid({
  rooms,
  selectedId,
  owing,
  onSelect,
}: {
  rooms: Room[];
  selectedId?: string | null;
  /** Số các phòng còn nợ, được tô màu cảnh báo. */
  owing?: Set<string>;
  onSelect: (room: Room) => void;
}) {
  // API đã xếp theo tầng rồi số phòng.
  const floors = [...new Set(rooms.map((room) => room.floor))];

  return (
    <div className="flex flex-col gap-4">
      {floors.map((floor) => (
        <section key={floor}>
          {/* Tên tầng */}
          <h3 className="mb-2 text-[13px] font-semibold text-muted">Tầng {floor}</h3>

          {/* Các phòng của tầng */}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(70px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(96px,1fr))]">
            {rooms
              .filter((room) => room.floor === floor)
              .map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSelect(room)}
                  aria-pressed={room.id === selectedId}
                  className={`flex min-w-0 flex-col rounded-xl border-2 px-1.5 py-2 text-left sm:px-2.5 ${
                    owing?.has(room.code) ? "bg-warn-soft text-warn" : room.tenancy ? "bg-ok-soft text-ok" : "text-muted"
                  } ${
                    room.id === selectedId
                      ? "border-primary"
                      : room.tenancy
                        ? "border-transparent"
                        : "border-dashed border-line"
                  }`}
                >
                  <span className="max-w-full truncate text-base font-bold">{room.code}</span>
                  <span className="whitespace-nowrap text-[11px] sm:text-xs">{owing?.has(room.code) ? "Còn nợ" : room.tenancy ? "Đang thuê" : "Trống"}</span>
                </button>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
