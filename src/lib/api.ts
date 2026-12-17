export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5026";

export type User = {
  id: string;
  email: string | null;
  phone: string | null;
  fullName: string;
  role: string;
  emailConfirmed: boolean;
};

export type AuthResponse = {
  accessToken: string;
  accessTokenExpiresAt: string;
  user: User;
};

/** Lỗi từ API (ProblemDetails). `code` là mã lỗi ngắn do backend đặt. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string | undefined,
    message: string,
    public fieldErrors: Record<string, string[]> = {},
  ) {
    super(message);
  }
}

/** Đổi mọi lỗi bắt được thành ApiError để hiển thị. */
export const toApiError = (e: unknown) =>
  e instanceof ApiError ? e : new ApiError(0, undefined, "Có lỗi xảy ra.");

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

async function parseError(res: Response): Promise<ApiError> {
  let body: { detail?: string; code?: string; errors?: Record<string, string[]> } = {};
  try {
    body = await res.json();
  } catch {
    // Không có body JSON.
  }
  const message =
    res.status === 429
      ? "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút."
      : (body.detail ?? "Có lỗi xảy ra. Vui lòng thử lại.");
  return new ApiError(res.status, body.code, message, body.errors);
}

async function send(path: string, init: RequestInit, withAuth: boolean) {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (withAuth && accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  try {
    return await fetch(`${API_URL}/api/v1${path}`, { ...init, headers, credentials: "include" });
  } catch {
    throw new ApiError(0, "network", "Không kết nối được máy chủ. Kiểm tra mạng và thử lại.");
  }
}

/** Gọi API. Nếu access token hết hạn (401) thì tự làm mới một lần rồi gọi lại. */
export async function api<T = void>(
  path: string,
  options: { method?: string; body?: unknown; auth?: boolean } = {},
): Promise<T> {
  const init: RequestInit = {
    method: options.method ?? (options.body !== undefined ? "POST" : "GET"),
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  };
  const withAuth = options.auth ?? false;

  let res = await send(path, init, withAuth);
  if (res.status === 401 && withAuth) {
    const refreshed = await refreshSession().catch(() => null);
    if (refreshed) res = await send(path, init, withAuth);
  }
  if (!res.ok) throw await parseError(res);
  return res.status === 204 || res.status === 202 ? (undefined as T) : ((await res.json()) as T);
}

let refreshing: Promise<AuthResponse> | null = null;

/** Làm mới phiên bằng refresh token trong cookie. Gộp các lần gọi đồng thời thành một. */
export function refreshSession(): Promise<AuthResponse> {
  refreshing ??= api<AuthResponse>("/auth/refresh", { method: "POST" })
    .then((session) => {
      setAccessToken(session.accessToken);
      return session;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}
