import { Button, InfoRow } from "@/components/ui/layout";
import type { Property } from "@/lib/properties";

/** Thẻ một nhà trọ trong danh sách. `selected`: đang được sửa. */
export function PropertyCard({
  property,
  selected,
  viewing,
  onOpen,
  onEdit,
}: {
  property: Property;
  selected: boolean;
  /** Đây là nhà đang xem. */
  viewing: boolean;
  onOpen: () => void;
  onEdit: () => void;
}) {
  return (
    <section
      className={`flex flex-col gap-3 rounded-2xl border bg-surface p-5 ${
        selected ? "border-primary" : "border-line"
      }`}
    >
      {/* Tên, địa chỉ và nhãn "Đang xem" */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 break-words">
          <h2 className="text-[17px] font-bold">{property.name}</h2>
          <p className="text-[13px] text-muted">
            {property.addressLine}, {property.ward}, {property.province}
          </p>
        </div>
        {viewing && (
          <span className="whitespace-nowrap rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">
            Đang xem
          </span>
        )}
      </div>

      {/* Số liệu */}
      <dl>
        <InfoRow label="Phòng" value={property.roomCount} />
        <InfoRow label="Đang thuê" value={`${property.occupiedCount} / ${property.roomCount}`} />
        {/* TODO: tạm ghi 0đ, nối số thật khi làm hóa đơn và thu tiền. */}
        <InfoRow label="Còn nợ kỳ này" value="0đ" />
      </dl>

      {/* Thao tác */}
      <div className="mt-auto flex gap-2.5">
        <Button variant="soft" className="flex-1" onClick={onOpen}>
          Mở
        </Button>
        <Button className="flex-1" onClick={onEdit}>
          Sửa
        </Button>
      </div>
    </section>
  );
}
