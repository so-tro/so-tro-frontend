// ---- Kiểu ----

/**
 * installed: đang mở như app. prompt: trình duyệt cho cài bằng một nút.
 * ios: phải cài qua menu Chia sẻ. manual: phải cài qua menu trình duyệt.
 */
export type InstallMode = "installed" | "prompt" | "ios" | "manual";

// Sự kiện riêng của Chrome, Edge; chưa có trong kiểu chuẩn của TypeScript.
type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

// ---- Giữ lời mời cài của trình duyệt ----

let deferred: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

/**
 * Trình duyệt chỉ phát lời mời cài một lần, thường trước khi người dùng mở Cài đặt, nên giữ lại từ lúc mở trang.
 * Trả về hàm gỡ.
 */
export function watchInstallPrompt() {
  const keep = (event: Event) => {
    event.preventDefault();
    deferred = event as InstallPromptEvent;
    notify();
  };
  const done = () => {
    deferred = null;
    notify();
  };
  window.addEventListener("beforeinstallprompt", keep);
  window.addEventListener("appinstalled", done);
  return () => {
    window.removeEventListener("beforeinstallprompt", keep);
    window.removeEventListener("appinstalled", done);
  };
}

// ---- Đọc trạng thái, cài ----

export function subscribeInstall(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function readInstallMode(): InstallMode {
  // navigator.standalone là cách riêng của iOS.
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (standalone) return "installed";
  if (deferred) return "prompt";
  // iPad đời mới tự xưng là Mac nhưng có màn cảm ứng.
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "manual";
}

/** Mở hộp thoại cài của trình duyệt. Mỗi lời mời chỉ dùng được một lần. */
export async function promptInstall() {
  const event = deferred;
  if (!event) return;
  deferred = null;
  await event.prompt();
  notify();
}
