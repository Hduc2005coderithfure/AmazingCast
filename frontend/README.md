# AmazingCast Frontend (Next.js App Router + TypeScript)

Mức GĐ1: giao diện xanh navy (`D-010`) + luồng dọc nhỏ (`/`, `/talents`, `/talents/[slug]`), dùng kiểu TS sinh tự động trong `lib/api/schema.d.ts` (không sửa tay) và client trong `lib/api/client.ts`.

## Cài đặt & chạy local

```bash
cd frontend
npm install
npm run dev
```

Mở http://localhost:3000 (cần backend chạy ở http://localhost:8000 hoặc đặt `NEXT_PUBLIC_API_BASE_URL` trong `frontend/.env.local`).

Biến môi trường mẫu (xem `.env.example` ở thư mục gốc):

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

## Kiểm tra lint & build

```bash
npm run lint
npm run build
```
