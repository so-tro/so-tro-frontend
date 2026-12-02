"use client";

import { useEffect, useRef } from "react";

type GoogleId = {
  initialize: (config: { client_id: string; callback: (r: { credential: string }) => void }) => void;
  renderButton: (el: HTMLElement, options: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
const SCRIPT_SRC = "https://accounts.google.com/gsi/client";

/** Nút "Đăng nhập với Google". Không hiện nếu chưa cấu hình NEXT_PUBLIC_GOOGLE_CLIENT_ID. */
export function GoogleButton({ onCredential }: { onCredential: (idToken: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const callback = useRef(onCredential);

  useEffect(() => {
    callback.current = onCredential;
  });

  useEffect(() => {
    if (!CLIENT_ID) return;

    const render = () => {
      const google = window.google?.accounts.id;
      if (!google || !container.current) return;
      google.initialize({ client_id: CLIENT_ID, callback: (r) => callback.current(r.credential) });
      google.renderButton(container.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width: 320,
      });
    };

    if (window.google) {
      render();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => script.removeEventListener("load", render);
  }, []);

  if (!CLIENT_ID) return null;
  return (
    <>
      <div className="flex items-center gap-3 text-[13px] text-muted">
        <span className="h-px flex-1 bg-line" />
        hoặc
        <span className="h-px flex-1 bg-line" />
      </div>
      <div ref={container} className="flex min-h-[44px] justify-center" />
    </>
  );
}
