# AmazingCast — Bảng công việc (`TASKS.md`)

> Trạng thái hợp lệ: `TODO` | `IN_PROGRESS` | `IN_REVIEW` | `DONE` | `BLOCKED`
> Quy tắc: mỗi agent chỉ nhận task có tên mình ở cột **Ai làm** và đủ điều kiện phụ thuộc (`D-017`: Claude = thuần code Backend, Antigravity = Frontend + docs, Codex = E2E/hỗ trợ nhẹ).

---

## GĐ 0 — Chốt yêu cầu & hợp đồng dữ liệu

| ID | Công việc | Ai làm | Phụ thuộc | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| T-001 | Tạo khung 4 tài liệu khởi đầu (`PLAN.md`, `SPEC.md`, `DECISIONS.md`, `TASKS.md`) | Antigravity | — | `DONE` | Đã khởi tạo trong `docs/` |
| T-002 | Xác nhận 3 chi tiết nhỏ còn lại trong `docs/SPEC.md` (form B2B có cần đăng nhập không, có thêm role ngoài 4 role đề xuất không, tên pháp lý footer & hosting) | Bạn | T-001 | `DONE` | Đã chốt: không CCCD, Casting Calls, xanh navy mới lạ, video nhúng link, báo tin Admin + Zalo, form Casting Calls bắt buộc đăng nhập, bộ lọc diễn viên, RBAC nhiều quyền, **Claude thuần code Backend (`D-017`)** |
| T-003 | Rà soát & hoàn thiện `SPEC.md` (luồng màn hình, giới hạn upload, `data-testid`, tiêu chí nghiệm thu; phần RBAC & endpoint chi tiết để `[CHỜ Claude — T-004]`) | Antigravity | T-002 | `DONE` | Đã cập nhật `docs/SPEC.md` mức sườn/demo; chờ Claude bổ sung `T-004` và Bạn duyệt ở `T-005` |
| T-004 | Tạo bộ Pydantic schema đầu tiên trong `backend/app/schemas/` (không có CCCD) | Claude | T-002 | `DONE` | Bản demo xong (6 test pass, ruff sạch), theo mặc định tạm của T-002. Enum dùng `BODY_DOUBLE`, id là UUID string |
| T-005 | Duyệt `SPEC.md` + schema đầu tiên | Bạn | T-003, T-004 | `DONE` | PO duyệt 2026-12-22 (`D-018`) |

---

## GĐ 1 — Dựng khung & 1 luồng dọc nhỏ

| ID | Công việc | Ai làm | Phụ thuộc | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| T-101 | Dựng khung `backend/`, `.github/` (CI pytest, ruff, check đồng bộ `openapi.json` ↔ TS), `.env.example` | Claude | T-005 | `IN_REVIEW` | Bản demo: FastAPI + CORS, `.env.example`, `.github/workflows/backend.yml` (bước kiểm tra đồng bộ cần git repo) |
| T-102 | Tạo project staging tách riêng (Supabase staging, Vercel preview, Render/Railway staging) & nhập env | Bạn | T-101 | `TODO` | Bạn tự nhập secret thật |
| T-103 | Tạo endpoint stub cho luồng dọc nhỏ (`health`, `talents` list + filter cơ bản, `talents/{slug}`) + sinh `openapi.json` & kiểu TS | Claude | T-101, T-004 | `IN_REVIEW` | Stub 8 diễn viên trong code, tìm không dấu; 16 test pass; TS ở `frontend/lib/api/schema.d.ts` |
| T-104 | Khởi tạo `frontend/` (Next.js App Router + TS), layout xanh navy mới lạ (`D-010`) + luồng dọc nhỏ (danh sách diễn viên, lọc cơ bản, xem hồ sơ) dùng kiểu TS sinh tự động & `data-testid` | Antigravity | T-103 | `IN_REVIEW` | `npm run lint` & `npm run build` pass; đã kiểm tra trình duyệt (desktop 1440px & mobile 390px) với backend :8000: tìm `"nguyen"` không dấu (2 kết quả), lọc giới tính/`BODY DOUBLE`, phân trang server, chi tiết hồ sơ (không lộ PII, 404 với `hidden-demo`), shortlist counter, 0 lỗi console |
| T-105 | Review chéo PR GĐ1 & duyệt luồng dọc nhỏ chạy trên staging | Antigravity + Bạn | T-103, T-104 | `TODO` | Cổng mở GĐ2 |

---

## GĐ 2 — Hoàn thiện phần khách xem *(tách thành các đợt nhỏ)*

| ID | Công việc | Ai làm | Phụ thuộc | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| T-201 | Thiết kế DB SQLAlchemy + Alembic migration + bật `unaccent`/`pg_trgm` + khóa RLS Supabase deny-all | Claude | T-105 | `TODO` | |
| T-202 | Thay stub bằng logic thật: lọc (`MAIN`/`SUPPORT`/`BODY DOUBLE`, chiều cao/cân nặng, tag kỹ năng), tìm kiếm tiếng Việt không dấu, phân trang server, endpoint Showcase & **Casting Calls** + sinh lại TS | Claude | T-201 | `TODO` | Kèm `pytest` |
| T-203 | Upload **ảnh** 2 bước (`presign` + `confirm` MIME/size + rate limit) + validate URL nhúng video (`D-012`) | Claude | T-201 | `TODO` | Script dọn file mồ côi có thể giao Codex |
| T-204 | Endpoint `POST /inquiries` (validate, rate limit, chống spam, lưu trạng thái gửi tin + **webhook Zalo** có chữ ký) | Claude | T-201 | `TODO` | Admin + Zalo chatbot (`D-013`) |
| T-205 | Hoàn thiện UI khách xem theo phong cách xanh navy mới lạ (`D-010`): Trang chủ/Showcase + logo nhãn hàng, bộ lọc đầy đủ, chi tiết hồ sơ (SEO/SSR/ISR), **Casting Calls**, Shortlist, Form casting/Ads + khối kênh chính thức chống giả mạo | Antigravity | T-105 *(đợi từng API/TS tương ứng)* | `TODO` | Chia thành 2–3 PR nhỏ |

---

## GĐ 3 — Tài khoản, Admin + E2E

| ID | Công việc | Ai làm | Phụ thuộc | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| T-301 | Backend Auth JWT verification + **RBAC nhiều quyền (`admin`/`staff`/`client`/`talent`)** + chống leo thang quyền/IDOR + đơn ứng tuyển Casting Calls + quản lý user (`admin`) + `audit_logs` + sinh lại TS | Claude | T-202..T-204 | `TODO` | Kèm `pytest` phân quyền đầy đủ |
| T-302 | Giao diện Đăng nhập/Đăng ký/Tài khoản cá nhân (`/login`, `/register`, `/account`) + Admin (`/admin`, phân quyền UI theo `admin`/`staff`, quản lý user chỉ cho `admin`, duyệt hồ sơ, Showcase, Casting Calls + đơn ứng tuyển, yêu cầu book, audit log) | Antigravity | T-301 | `TODO` | Có `noindex` |
| T-303 | Viết & chạy Playwright E2E trong `e2e/` cho các luồng chính (khách xem + casting apply + shortlist + inquiry + admin) | Codex *(tùy chọn)* | T-205, T-302 | `TODO` | Bám sát `data-testid` ở `SPEC.md`; không chặn ra mắt nếu Codex hết limit |
| T-304 | Script phụ trợ dọn ảnh mồ côi (upload chưa `confirm`) | Codex *(tùy chọn)* | T-203 | `TODO` | Task nhỏ, độc lập |

---

## GĐ 4 — Kiểm tra & ra mắt

| ID | Công việc | Ai làm | Phụ thuộc | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| T-401 | Soát bảo mật & SEO theo toàn bộ checklist trong `docs/PLAN.md` | Antigravity + Codex | T-302 | `TODO` | Soát chéo code backend/frontend |
| T-402 | Tối ưu media, seed tài khoản Admin đầu tiên an toàn, đảm bảo staging/prod không bị ngủ đông | Claude + Bạn | T-401 | `TODO` | Bạn tự nhập mật khẩu/secret thật |
| T-403 | AmazingCast dùng thử (UAT) trên staging & chốt sửa lỗi cuối | Bạn | T-402 | `TODO` | |
| T-404 | Deploy production, bật backup **và kiểm tra restore thành công 1 lần** | Bạn + Claude | T-403 | `TODO` | |
