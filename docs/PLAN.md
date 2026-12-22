# AmazingCast — Kế hoạch triển khai (Phương án C: Next.js + FastAPI + Supabase)

> Tài liệu dùng chung cho **Bạn**, **Claude**, **Antigravity**, **Codex**.
> Mọi agent bắt buộc đọc `docs/PLAN.md`, `docs/SPEC.md`, `docs/DECISIONS.md` và mục được giao trong `docs/TASKS.md` trước khi làm việc.

---

## 1. Phân vai & ranh giới thư mục (`D-017`)

| Vai | Phụ trách chính | Ranh giới thư mục | Không làm |
|---|---|---|---|
| **Bạn** *(Product Owner)* | Chốt yêu cầu với AmazingCast, duyệt `SPEC.md` và giao diện trên staging, tự nhập API key/secret thật lên Vercel/Render/Supabase, merge PR | Toàn quyền duyệt & merge | Không giao code tính năng khi `SPEC.md` chưa chốt; không dán secret thật vào chat với AI |
| **Claude** *(Backend Engineer chính — thuần code)* | Toàn bộ backend FastAPI, Pydantic schema, DB (SQLAlchemy + Alembic), khóa Supabase RLS, Auth JWT & RBAC nhiều quyền, upload ảnh 2 bước, tìm kiếm tiếng Việt không dấu, chống spam, webhook Zalo, CI/CD, `.env.example`, **sinh lại `openapi.json` và kiểu TS** khi schema đổi, viết `pytest` | `backend/`, `.github/`, `.env.example`, và **chỉ file kiểu TS sinh tự động** trong `frontend/lib/api/` | Không sửa giao diện trong `frontend/`; không tự merge code; không tốn lượt vào tài liệu dài nếu đã có Antigravity hỗ trợ |
| **Antigravity** *(Frontend + Tài liệu phối hợp + Review chéo)* | Toàn bộ giao diện Next.js (Showcase, bộ lọc, hồ sơ, Casting Calls, Shortlist, Đăng nhập/Đăng ký/Tài khoản, form casting/Ads, **và trang Admin**); responsive, trạng thái loading/lỗi/rỗng; SEO/SSR/ISR; gắn đúng `data-testid`; kiểm tra trực quan trên trình duyệt; hỗ trợ cập nhật `docs/` & soát chéo PR theo `SPEC.md` | `frontend/` *(trừ file kiểu TS sinh tự động)*, `docs/` | Không sửa code backend/Pydantic schema, không sửa file kiểu TS do máy sinh, không gọi thẳng database Supabase |
| **Codex** *(QA / Hỗ trợ nhẹ — ngoài đường găng)* | Các task nhỏ, độc lập: viết/chạy test **Playwright E2E (`e2e/`)**, script phụ trợ nhỏ (vd: dọn file mồ côi), hoặc rà soát nhanh PR theo checklist bảo mật | `e2e/` *(và script nhỏ khi được giao)* | Không giữ task chặn tiến độ chính; không tự ý sửa UI `frontend/` hoặc lõi `backend/` |

---

## 2. Bộ công cụ & nguyên tắc kỹ thuật

| Lớp | Công cụ | Ghi chú |
|---|---|---|
| Frontend | Next.js (App Router, TypeScript) | SEO tốt bằng SSR/ISR; invalidate cache khi Admin duyệt/sửa hồ sơ |
| Backend | FastAPI (Python 3.12) + Pydantic | Nguồn sự thật cho dữ liệu và validate toàn bộ form |
| Truy cập DB | SQLAlchemy + Alembic | Quản lý migration DB theo phiên bản |
| Database | Supabase Postgres (`unaccent`, `pg_trgm`; bật `pgvector` khi làm AI) | Hỗ trợ tìm kiếm tiếng Việt không dấu. **Khóa truy cập trực tiếp từ trình duyệt (RLS deny-all / tắt Data API)** — mọi truy cập DB đi qua FastAPI |
| Đăng nhập & Phân quyền (RBAC) | Supabase Auth → FastAPI verify JWT | Kiểm tra `aud`, `exp`, chữ ký. **Nhiều vai trò:** `admin`, `staff`, `client`, `talent` *(xem `SPEC.md`)*. Vai trò lấy từ DB `users.role` hoặc `app_metadata` — **không** lấy từ `user_metadata`. Tự đăng ký chỉ được gán quyền thấp nhất (`talent` / `client`), không bao giờ tự gán `admin`/`staff` |
| Upload media | Ảnh: **2 bước** (FastAPI cấp presigned URL → upload thẳng Supabase Storage → `confirm`). Video: **nhúng link** | Server kiểm tra MIME/dung lượng thực tế trước khi đánh dấu `active`; rate limit endpoint cấp URL; dọn file mồ côi. Video chỉ nhận link từ domain cho phép (`D-012`) |
| Đồng bộ kiểu dữ liệu | FastAPI sinh `openapi.json` → `openapi-typescript` sinh kiểu TS | **Claude** chạy sinh lại và commit chung trong PR khi schema đổi; CI chặn PR nếu file TS lệch schema |
| Chống spam & báo tin | Rate limit + Cloudflare Turnstile (hoặc honeypot) + thông báo **Admin + Zalo chatbot** | Lưu DB/Admin trước, rồi bắn webhook Zalo bất đồng bộ có chữ ký (`D-013`) |
| Test & Lint | `pytest` (BE), `Playwright` (E2E theo `data-testid`), `ruff` (Python), `ESLint` (TS) | Antigravity tự kiểm tra layout/console trên trình duyệt trước khi mở PR FE |
| Deploy & Giám sát | Vercel (FE), Render hoặc Railway (BE), Sentry (theo dõi lỗi — tùy chọn) | **Staging tách riêng hẳn project/DB/bucket Supabase** với production; lưu ý tránh cold start server khi UAT |
| AI (sau này) | Module `backend/app/ai/`, gọi SDK chính thức ở backend | Không gửi dữ liệu cá nhân (SĐT, email cá nhân...) cho dịch vụ AI |

---

## 3. Cấu trúc thư mục

```text
amazingcast/
├── .github/                 # CI (pytest, ruff, ESLint, kiểm tra đồng bộ openapi/TS, build FE)
├── docs/
│   ├── PLAN.md              ← file này
│   ├── SPEC.md              ← màn hình, luồng nghiệp vụ, bảo mật, data-testid, tiêu chí nghiệm thu
│   ├── DECISIONS.md         ← nhật ký quyết định (trí nhớ chung của các agent)
│   └── TASKS.md             ← bảng việc theo từng đợt + trạng thái
├── backend/
│   ├── app/
│   │   ├── schemas/         ← Pydantic: NGUỒN SỰ THẬT (Claude)
│   │   ├── api/             ← endpoints (Claude)
│   │   ├── models/          ← SQLAlchemy models (Claude)
│   │   ├── services/        ← nghiệp vụ, upload confirm, tìm kiếm, thông báo Zalo (Claude)
│   │   └── ai/              ← để trống, dành cho giai đoạn sau
│   ├── alembic/             ← migration DB (Claude)
│   └── tests/               ← pytest (Claude)
├── frontend/
│   └── lib/api/             ← kiểu TS sinh tự động (Claude/CI cập nhật) + client gọi API (Antigravity)
├── e2e/                     ← Playwright E2E (Codex, hỗ trợ QA)
└── .env.example             ← mẫu biến môi trường (không chứa giá trị thật)
```

---

## 4. Luật chung & vòng lặp làm việc

### Luật chung
1. **Nguồn sự thật duy nhất** là `backend/app/schemas/` + `docs/SPEC.md`.
2. **Đổi dữ liệu = sửa Pydantic schema trước** → **Claude** sinh lại `openapi.json` & kiểu TS trong cùng PR → CI chặn nếu lệch.
3. **Antigravity không sửa** file kiểu TS do máy sinh và **không gọi thẳng bảng DB Supabase**.
4. **Git:** mỗi agent làm đúng thư mục, tạo nhánh riêng (`fe/...`, `be/...`, `qa/...`) → mở PR → review chéo (Antigravity/Codex rà theo `SPEC.md` & checklist bảo mật) → Bạn merge.
5. **Mọi quyết định mới ghi vào `docs/DECISIONS.md`** (các agent không nhớ cuộc trò chuyện của nhau).
6. **Không gửi dữ liệu cá nhân** của diễn viên cho dịch vụ AI; **tạm thời không thu thập/lưu CCCD**.
7. **Không dùng `mockData.json`.** Từ GĐ1, backend cung cấp endpoint tạm (stub) đúng schema.
8. **Làm theo từng lát cắt dọc nhỏ** (1–2 tính năng/đợt), xong và duyệt luồng mới mở rộng.

### Vòng lặp chuẩn cho mỗi đợt việc
1. **Bạn + Antigravity** chốt phạm vi đợt việc → cập nhật `docs/SPEC.md` & `docs/TASKS.md` *(và `data-testid` nếu có UI mới)*.
2. **Claude** (`be/...`): sửa `backend/app/schemas/` + code API (hoặc stub ở GĐ1) → sinh lại `openapi.json` & kiểu TS → chạy `pytest`/ruff → mở PR.
3. **Review chéo (Antigravity/Codex)** kiểm tra hợp đồng & bảo mật → **Bạn** merge.
4. **Antigravity** (`fe/...`): pull code mới → dựng UI dùng API & `data-testid` → kiểm tra trực quan trên trình duyệt → mở PR.
5. **Review nhanh** (Bạn / Codex / Claude nếu cần soát API) → **Bạn** merge.
6. **Codex** *(nếu còn limit)* chạy/viết Playwright E2E cho luồng vừa xong → báo kết quả.
7. **Bạn** duyệt trên staging → chuyển đợt tiếp theo.

---

## 5. Các giai đoạn

| GĐ | Ai | Đầu ra | Xong khi |
|---|---|---|---|
| **0. Chốt yêu cầu & kiến trúc** | Bạn + Antigravity | `SPEC.md` hoàn chỉnh (RBAC, endpoint, `data-testid`, tiêu chí nghiệm thu) | Bạn duyệt `SPEC.md` |
| **1. Dựng khung + 1 luồng dọc nhỏ** | Claude + Antigravity | Monorepo, `.env.example`, CI, staging tách riêng. Pydantic schema + stub endpoint đúng schema + kiểu TS. Chạy thử **1 luồng dọc nhỏ** (danh sách diễn viên → lọc cơ bản → xem hồ sơ) | Luồng nhỏ chạy mượt trên staging |
| **2. Hoàn thiện phần khách xem** *(theo từng đợt nhỏ)* | Claude + Antigravity | Showcase, bộ lọc đầy đủ & tìm kiếm tiếng Việt không dấu, chi tiết hồ sơ, Casting Calls, Shortlist, form casting/tư vấn Ads (chống spam + webhook Zalo). DB + Alembic + upload ảnh 2 bước + `pytest` | Duyệt trọn luồng khách xem trên staging |
| **3. Tài khoản, Admin + E2E** | Claude + Antigravity (+ Codex E2E) | Auth JWT + RBAC (`admin`/`staff`/`client`/`talent`) + đơn ứng tuyển Casting Calls + trang quản trị + `audit_logs`. Playwright E2E các luồng chính | Test pass & duyệt trên staging |
| **4. Kiểm tra & ra mắt** | Bạn + Claude + Antigravity | Soát bảo mật theo checklist, tối ưu media/SEO, UAT với AmazingCast (tránh cold start), seed tài khoản Admin đầu tiên an toàn, deploy production, bật backup **và thử restore 1 lần** | AmazingCast duyệt |

---

## 6. Checklist bảo mật & ra mắt (chốt ở GĐ0, kiểm tra ở GĐ4)

### Bảo mật
- [ ] Khóa truy cập DB trực tiếp qua Supabase Data API (RLS deny-all; chỉ FastAPI truy cập DB)
- [ ] Upload 2 bước: giới hạn dung lượng/định dạng + backend xác nhận MIME/kích thước thực tế + rate limit endpoint cấp URL
- [ ] Validate mọi form ở backend (Pydantic), không chỉ ở frontend
- [ ] Chống spam form công khai: rate limit + Turnstile (hoặc honeypot)
- [ ] Endpoint nội bộ/cá nhân yêu cầu JWT hợp lệ + kiểm tra đúng vai trò (RBAC lấy từ DB/`app_metadata`, không lấy từ `user_metadata`)
- [ ] Tự đăng ký tài khoản chỉ được gán quyền thấp nhất (`talent`/`client`); chặn leo thang đặc quyền & IDOR (mỗi user chỉ đọc/sửa dữ liệu của chính mình)
- [ ] Ghi nhật ký thao tác Admin (audit log: ai duyệt/từ chối/sửa/xóa)
- [ ] Thông tin liên hệ diễn viên **không** trả ra ở API công khai
- [ ] **Không thu thập/lưu CCCD** trong giai đoạn này (nếu thay đổi sau này phải đánh giá riêng rủi ro bảo mật & Nghị định 13/2023)
- [ ] CORS chỉ cho phép đúng domain staging/production; bật security headers cơ bản
- [ ] Secret (Supabase service key, DB URL, key thông báo/AI) chỉ nằm ở backend / biến môi trường server; không commit `.env`

### Vận hành & ra mắt
- [ ] Staging và Production tách riêng hoàn toàn project/DB/bucket Supabase
- [ ] Có `.env.example` đầy đủ cho BE/FE
- [ ] Seed tài khoản Admin đầu tiên an toàn (không hardcode mật khẩu trong code)
- [ ] Bật theo dõi lỗi (log/monitoring) và cảnh báo form casting mới
- [ ] SEO cơ bản (metadata, OpenGraph, sitemap) & cơ chế làm mới cache (SSR/ISR) hoạt động đúng
- [ ] Bật sao lưu database định kỳ **và đã kiểm tra khôi phục (restore) thành công 1 lần**
- [ ] Đã xử lý vấn đề cold start của backend trên môi trường UAT/production
