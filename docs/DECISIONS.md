# AmazingCast — Nhật ký quyết định (`DECISIONS.md`)

> File này là **trí nhớ chung** của Bạn, Claude, Codex và Antigravity.
> Mỗi khi chốt hoặc thay đổi một quyết định kiến trúc/nghiệp vụ, ghi thêm một mục mới ở cuối file (không xóa quyết định cũ — nếu thay đổi thì ghi mục mới tham chiếu mục cũ).

---

## Danh sách quyết định đã chốt

### D-001 — Kiến trúc tổng thể (Phương án C)
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Dùng **Next.js (App Router, TypeScript)** cho frontend, **FastAPI (Python 3.12) + Pydantic + SQLAlchemy + Alembic** cho backend, **Supabase** làm Postgres DB + Storage + Auth. Deploy dự kiến Vercel (FE) và Render/Railway (BE).

### D-002 — Phân vai & ranh giới thư mục
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:**
  - **Bạn:** Product Owner, chốt yêu cầu, tự quản lý secret thật, duyệt & merge PR.
  - **Claude:** Kiến trúc sư + Reviewer (`docs/`, `backend/app/schemas/`), không viết code tính năng; chốt thêm tiêu chí nghiệm thu & danh sách `data-testid`.
  - **Codex:** Backend + Infra/CI + QA (`backend/` trừ `schemas/`, `.github/`, `e2e/`, và chỉ file TS sinh tự động trong `frontend/lib/api/`).
  - **Antigravity:** Toàn bộ giao diện Next.js gồm cả Admin (`frontend/` trừ file TS sinh tự động) + kiểm tra trực quan trên trình duyệt.

### D-003 — Contract-first & trách nhiệm sinh lại kiểu TS
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Pydantic schema (`backend/app/schemas/`) là nguồn sự thật duy nhất → sinh `openapi.json` → `openapi-typescript` sinh kiểu TS trong `frontend/lib/api/`. **Codex** chịu trách nhiệm chạy sinh lại và commit chung trong PR mỗi khi schema thay đổi; CI chặn PR nếu bị lệch.

### D-004 — Không dùng `mockData.json`
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Từ GĐ1, backend trả dữ liệu mẫu từ endpoint tạm (stub) đúng schema Pydantic, nên frontend luôn đi qua lớp API thật ngay từ đầu.

### D-005 — Tạm thời không thu thập/lưu CCCD
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Phiên bản hiện tại **không thu thập, không lưu trữ CCCD** của diễn viên để giảm thiểu rủi ro bảo mật và pháp lý (dữ liệu cá nhân nhạy cảm). Nếu AmazingCast thực sự yêu cầu sau này, phải mở quyết định mới và thiết kế lưu trữ/phân quyền riêng.

### D-006 — Khóa cửa phụ Supabase & xác thực vai trò phía server
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Mọi truy cập DB đi qua FastAPI. Khóa truy cập trực tiếp bảng dữ liệu qua Supabase Data API (RLS deny-all / tắt Data API). FastAPI kiểm tra JWT của Supabase Auth và chỉ tin vai trò lấy từ `app_metadata` hoặc bảng DB nội bộ — không tin `user_metadata`.

### D-007 — Tách biệt Staging và Production
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Môi trường staging sử dụng project/database/bucket Supabase tách riêng hoàn toàn với production. Không dùng chung dữ liệu.

### D-008 — Chia việc theo từng lát cắt dọc nhỏ
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Bắt đầu GĐ1 bằng 1 luồng dọc nhỏ (danh sách diễn viên → lọc cơ bản → xem hồ sơ) chạy thông suốt trên staging trước khi mở rộng toàn bộ GĐ2.

### D-009 — Đưa trang Casting Calls / Tin tuyển vai vào MVP
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Website MVP có sẵn khu vực **Casting Calls / Tin tuyển vai** (`/casting-calls`, `/casting-calls/[slug]` và `/admin/casting-calls`) để hiển thị thông tin job (tên job, ngày Fitting/Shooting, loại vai `MAIN`/`SUPPORT`/`BODY DOUBLE`, độ tuổi, yêu cầu đặc biệt, ảnh tham khảo) kèm nút đăng ký/liên hệ chính thức.
- **Lý do:** Sát với hoạt động thực tế trên Fanpage `facebook.com/AmazingCast/` (cộng đồng 22K người theo dõi) và giúp diễn viên tra cứu nguồn tin chính thức, tránh fanpage giả mạo.

### D-010 — Định hướng màu sắc & phong cách giao diện
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Giữ **xanh navy** làm màu thương hiệu chủ đạo, nhưng thiết kế theo **phong cách hoàn toàn mới lạ, hiện đại và khác biệt** (không lặp lại kiểu tờ rơi cũ hay mẫu agency truyền thống). Hệ màu nhấn phụ và bộ nhận diện UI chi tiết sẽ được Antigravity đề xuất và Bạn duyệt trước khi làm đại trà GĐ2.

### D-011 — Khối thông tin kênh chính thức & chống giả mạo
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Footer và trang Liên hệ hiển thị rõ thông tin chính thức của AmazingCast (địa chỉ Phú Nhuận, SĐT, email, domain `amazingcast.vn`, link Fanpage chính thức) và lưu ý chống giả mạo để tăng độ tin cậy cho cả nhãn hàng và diễn viên.

### D-012 — Video showreel & Showcase dùng nhúng link
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt (có thể điều chỉnh sau nếu cần)
- **Nội dung:** Giai đoạn đầu **không upload file video gốc** lên Supabase Storage; thay bằng **nhúng link** (YouTube, Vimeo, TikTok, Facebook Reels/Video). Backend chỉ chấp nhận danh sách domain cho phép (chống XSS). Chỉ ảnh mới đi qua luồng upload 2 bước.
- **Lý do:** Nhẹ, tốc độ tải nhanh, tiết kiệm dung lượng và egress.

### D-013 — Nhận thông báo yêu cầu mới trên Admin + Zalo chatbot
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Khi có khách gửi yêu cầu casting/tư vấn Ads, hệ thống **luôn lưu DB và hiển thị trên Admin** trước, đồng thời bắn sự kiện sang **Zalo** (qua webhook có chữ ký bảo mật hoặc adapter kết nối chatbot Zalo do Bạn thiết kế). Lỗi phía Zalo không được làm mất lead hay làm fail form của khách; lưu trạng thái gửi thông báo (`pending`/`sent`/`failed`).
- **Ảnh hưởng:** Backend tách riêng module gửi thông báo (`services/notifications.py`) + biến môi trường `ZALO_WEBHOOK_URL` / `ZALO_WEBHOOK_SECRET` trong `.env.example`.

### D-014 — Ứng tuyển Casting Calls ngay trên web (bắt buộc đăng nhập)
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Diễn viên/ứng viên gửi đơn ứng tuyển Casting Calls trực tiếp qua form trên website và **bắt buộc phải đăng nhập** (Supabase Auth) để gửi đơn, hạn chế spam và giúp theo dõi trạng thái đơn trong `/account`.
- **Ảnh hưởng:** Bổ sung bảng `casting_applications`, route `/login`, `/register`, `/account`, và thông báo đơn mới về Admin (+ Zalo nếu bật).

### D-015 — Xác nhận bộ lọc diễn viên sát thực tế
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:** Bộ lọc diễn viên/KOL gồm: giới tính, nhóm tuổi, chiều cao, cân nặng/số đo (hỗ trợ `BODY DOUBLE`), khu vực, loại vai/thế mạnh (`MAIN`, `SUPPORT`, `BODY DOUBLE`, diễn viên gia đình, người mẫu KV...), và tag kỹ năng/điều kiện đặc biệt, kết hợp tìm kiếm tiếng Việt không dấu.

### D-016 — Hệ thống phân quyền nhiều vai trò (RBAC)
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt (ma trận quyền chi tiết do Claude hoàn thiện & Bạn duyệt)
- **Nội dung:** Nâng cấp từ mô hình 1 vai trò `admin` lên hệ thống nhiều vai trò: `admin`, `staff`, `client` (khách hàng), `talent` (diễn viên/ứng viên) — có thể mở rộng thêm nếu Bạn yêu cầu. Tự đăng ký chỉ gán quyền thấp nhất (`talent`/`client`); chỉ `admin` mới đổi/gán quyền `staff`/`admin`; kiểm tra sở hữu (chống IDOR) trên mọi dữ liệu cá nhân.
- **Ảnh hưởng:** Thay đổi lớn so với `PLAN.md` ban đầu — cần bảng `users` + phân quyền chặt ở FastAPI và test phân quyền (`pytest`) trước khi mở công khai.

### D-017 — Chuyển Claude sang thuần code Backend, Codex hỗ trợ nhẹ/QA
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt *(thay thế `D-002`, cập nhật người sinh TS trong `D-003`)*
- **Nội dung:**
  - **Claude:** Thuần code Backend (`backend/` gồm `schemas/`, `api/`, `models/`, `services/`, `alembic/`, `tests/`), `.github/`, `.env.example`, **sinh lại `openapi.json` và kiểu TS** trong cùng PR mỗi khi schema đổi, viết `pytest`. Không sửa UI `frontend/`.
  - **Antigravity:** Toàn bộ giao diện `frontend/` (trừ kiểu TS sinh tự động) + kiểm tra trực quan trình duyệt + hỗ trợ giữ `docs/` & soát chéo PR theo `SPEC.md`.
  - **Codex:** Chỉ nhận task nhỏ, độc lập (Playwright E2E trong `e2e/`, script phụ trợ, review nhanh checklist bảo mật) — **không nằm trên đường găng**.
  - **Bạn:** Duyệt yêu cầu, quản lý secret thật, duyệt & merge PR.
- **Lý do:** Codex dễ chạm giới hạn (limit) và yếu hơn ở backend phức tạp; dồn Claude vào code backend giúp chất lượng DB/RBAC/API cao hơn và tiến độ không bị nghẽn khi Codex hết limit.
- **Ảnh hưởng:** Cập nhật `AGENTS.md`, `CLAUDE.md`, `docs/PLAN.md`, `docs/SPEC.md`, `docs/TASKS.md`.

### D-018 — PO duyệt GĐ0 (SPEC, schema, RBAC, endpoint) ở mức sườn/demo
- **Ngày:** 2026-12-22
- **Trạng thái:** Đã chốt
- **Nội dung:**
  - Form `/contact` (casting / tư vấn Ads) gửi **không cần đăng nhập** (honeypot + rate limit cơ bản); đã đăng nhập thì gắn `user_id`.
  - Chỉ dùng 4 role `admin` / `staff` / `client` / `talent`.
  - Ảnh: `jpeg/png/webp`, ≤ 5 MB/ảnh, tối đa 10 ảnh/hồ sơ, 5 ảnh/đơn ứng tuyển.
  - Tên pháp lý footer: `CÔNG TY TNHH DỊCH VỤ GIẢI TRÍ AMAZING CAST`.
  - Ma trận RBAC & hợp đồng endpoint trong `SPEC.md` được duyệt.
  - Giai đoạn hiện tại code mức sườn/demo, bảo mật mức cơ bản.
  - Repo: `github.com/Hduc2005coderithfure/AmazingCast`.
- **Lý do:** PO duyệt toàn bộ để vào GĐ1.
- **Ảnh hưởng:** `SPEC.md` chuyển `APPROVED`; `ApplicationCreate.photo_upload_ids` tối đa 5; T-002, T-003, T-004, T-005 → `DONE`.

---

## Mẫu ghi quyết định mới

```markdown
### D-00X — <Tiêu đề ngắn>
- **Ngày:** YYYY-MM-DD
- **Trạng thái:** Đã chốt / Đề xuất / Thay thế D-00Y
- **Nội dung:** <Quyết định là gì>
- **Lý do:** <Tại sao chọn phương án này>
- **Ảnh hưởng:** <File/module/agent nào chịu tác động>
```
