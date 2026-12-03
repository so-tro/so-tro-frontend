import type { Room } from "@/lib/rooms";

/** Sơ đồ phòng theo tầng, màu theo trạng thái. */
export function RoomGrid({
  rooms,
  selectedId,
  onSelect,
}: {
  rooms: Room[];
  selectedId: string | null;
  onSelect: (room: Room) => void;
}) {
  // API đã xếp theo tầng rồi số phòng.
  const floors = [...new Set(rooms.map((room) => room.floor))];

  return (
    <div className="flex flex-col gap-5">
      {floors.map((floor) => (
        <section key={floor}>
          {/* Tên tầng */}
          <h2 className="mb-2 text-sm font-semibold text-muted">Tầng {floor}</h2>

          {/* Các phòng của tầng */}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5">
            {rooms
              .filter((room) => room.floor === floor)
              .map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSelect(room)}
                  aria-pressed={room.id === selectedId}
                  className={`flex min-w-0 flex-col items-center gap-0.5 rounded-xl border-2 px-2 py-3 ${
                    room.tenancy ? "bg-ok-soft text-ok" : "bg-surface text-muted"
                  } ${room.id === selectedId ? "border-primary" : "border-transparent"}`}
                >
                  <span className="max-w-full truncate text-base font-bold">{room.code}</span>
                  <span className="text-xs">{room.tenancy ? "Đang thuê" : "Trống"}</span>
                </button>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
