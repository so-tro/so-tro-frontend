// Thứ tự quan trọng: Edge và Cốc Cốc cũng tự xưng Chrome, Chrome cũng tự xưng Safari; iPad tự xưng Mac.
const browsers: [RegExp, string][] = [
  [/Edg/, "Edge"],
  [/coc_coc/, "Cốc Cốc"],
  [/Firefox|FxiOS/, "Firefox"],
  [/Chrome|CriOS/, "Chrome"],
  [/Safari/, "Safari"],
];

const systems: [RegExp, string][] = [
  [/iPhone/, "iPhone"],
  [/iPad/, "iPad"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/Mac OS/, "macOS"],
  [/Linux/, "Linux"],
];

/** Rút chuỗi User-Agent thành "Chrome trên Windows". Không nhận ra thì ghi rõ là không rõ. */
export function describeDevice(userAgent: string | null) {
  const find = (list: [RegExp, string][]) => list.find(([pattern]) => pattern.test(userAgent ?? ""))?.[1];
  const found = [find(browsers), find(systems)].filter(Boolean);
  return found.length ? found.join(" trên ") : "Thiết bị không rõ";
}
