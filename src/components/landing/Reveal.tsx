"use client";

import { useEffect, useRef } from "react";

/**
 * Hiện dần nội dung khi cuộn tới. Chỉ ẩn sau khi JavaScript đã chạy, nên không có JS
 * hoặc máy bật giảm chuyển động thì nội dung vẫn hiện bình thường.
 * Đổi thuộc tính data-reveal trực tiếp trên thẻ để không phải render lại.
 */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  // ---- Theo dõi khi phần tử lọt vào màn hình ----
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Phần tử đang nằm trong màn hình lúc tải trang thì để nguyên, khỏi nháy.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="h-full transition duration-700 ease-out data-[reveal=hidden]:translate-y-6 data-[reveal=hidden]:opacity-0"
    >
      {children}
    </div>
  );
}
