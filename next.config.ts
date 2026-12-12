import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Các trang trong (app) nằm sau cổng đăng nhập chạy ở client: lúc prerender chưa biết ai đăng nhập nên
    // AppShell chỉ hiện skeleton và không render trang. Kiểm tra ngầm định "điều hướng tức thì" ở dev khi đó
    // báo "segment bị bỏ qua" (nhãn Insight), nên chỉ kiểm tra segment nào tự khai báo `instant`.
    instantInsights: { validationLevel: "manual-warning" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
