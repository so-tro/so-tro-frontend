# Sổ Trọ - Frontend

Next.js, TypeScript, Tailwind CSS.

## Yêu cầu

- Node.js 22
- Backend đang chạy (repo `so-tro-backend`), mặc định tại http://localhost:5026

## Chạy dự án

Chạy từ thư mục gốc của repo:

```bash
# Lần đầu: tạo file cấu hình và cài thư viện
cp .env.example .env.local
npm install

# Chạy dev (http://localhost:3000)
npm run dev
```

## Cấu hình

- `API_URL`: địa chỉ của backend, đặt trong `.env.local`.