# AmazingCast — Nhật ký công việc (`WORKLOG.md`)

> Ghi lại những gì các agent đã làm theo từng ngày. Mục mới thêm ở cuối.
> Người điều phối: Claude (Backend, `D-017`). Phạm vi mức sườn/demo theo yêu cầu PO.

---

## 2026-12-22

### Điều phối
- Đọc `PLAN.md`, `SPEC.md`, `DECISIONS.md`, `TASKS.md`; chia việc GĐ0 theo `D-017`.
- Tìm ra cách tự giao việc cho Antigravity qua CLI: `agy -p "<prompt>" --mode accept-edits` (chạy nền từ thư mục gốc). PO không phải dán prompt thủ công.
- Mặc định tạm cho T-002 (chờ PO xác nhận): form `/contact` gửi không cần đăng nhập (honeypot); chỉ 4 role `admin`/`staff`/`client`/`talent`.
- PO chốt: hiện tại chỉ code mức sườn/demo, bảo mật mức cơ bản; bỏ qua cổng duyệt T-005 để vào GĐ1 luôn.

### T-004 — Pydantic schema (Claude subagent) → `IN_REVIEW`
- Tạo `backend/pyproject.toml`, `backend/.gitignore`, venv `backend/.venv` (Python 3.13).
- `backend/app/schemas/`: `common` (Role, Gender, CastingRoleType, ReviewStatus, `Page[T]`), `media` (VideoUrl chỉ nhận domain cho phép, upload presign/confirm ảnh jpeg/png/webp ≤ 5 MB), `talent` (Card/Detail công khai **không PII**, Admin, Write), `showcase`, `casting`, `inquiry` (có `notify_status`), `user` (đăng ký bỏ qua `role`), `audit`.
- `backend/tests/test_schemas.py`: không có CCCD, public không lộ PII, đăng ký không nhận role, whitelist video, giới hạn upload.
- Kết quả (Claude tự chạy lại): `6 passed`, `ruff: All checks passed!`.
- Giả định: enum `BODY_DOUBLE` (gạch dưới), id là UUID string, honeypot có giá trị → 422.

### T-003 — Hoàn thiện `SPEC.md` (Antigravity qua `agy`) → `IN_REVIEW`
- Đánh số lại mục 1–7, sửa tham chiếu T-003 → T-004.
- Thêm role được vào + trạng thái loading/empty/error cho 19 route.
- Bổ sung `data-testid` còn thiếu; giới hạn upload (5 MB, đề xuất 10 ảnh/hồ sơ, 5 ảnh/đơn — `[CẦN CHỐT]`).
- Tiêu chí nghiệm thu cho T-103, T-104, T-201..T-205; ghi mặc định tạm T-002 vào câu hỏi mở.
- Để chỗ `[CHỜ Claude — T-004]` cho ma trận RBAC & hợp đồng endpoint.

### T-101 — Khung backend (Claude subagent) → `IN_REVIEW`
- `backend/app/main.py` (FastAPI, prefix `/api/v1`, CORS từ `CORS_ORIGINS`), `backend/app/core/config.py` (pydantic-settings).
- `.env.example` (chỉ tên biến, không giá trị), `.gitignore` gốc, `backend/README.md`.
- `.github/workflows/backend.yml`: ruff + pytest + kiểm tra `openapi.json` ↔ TS đồng bộ (bước này chỉ chạy được khi dự án là git repo).

### T-103 — Stub luồng dọc nhỏ (Claude subagent) → `IN_REVIEW`
- `GET /api/v1/health`, `GET /api/v1/talents` (lọc q/gender/role_type/region/tags/chiều cao/tuổi + phân trang → `Page[TalentCard]`), `GET /api/v1/talents/{slug}` (`TalentDetail`, 404).
- `backend/app/services/stub_data.py`: 8 diễn viên mẫu (1 bị ẩn), lưu dạng Admin nhưng chỉ trả bản công khai → không lộ PII. Tìm không dấu bằng `unicodedata` (gõ "nguyen" ra "Nguyễn", "duc" ra "Đức").
- Sinh hợp đồng: `backend/openapi.json` + `frontend/lib/api/schema.d.ts` qua `bash backend/scripts/gen_types.sh` (kết quả ổn định giữa các lần chạy).
- Kết quả (Claude tự chạy lại): `16 passed`, `ruff: All checks passed!`; curl health/talents OK, CORS cho `localhost:3000`.
- Đề xuất ma trận RBAC (16 nhóm chức năng × 5 vai) + hợp đồng ~30 endpoint gửi Antigravity chép vào `SPEC.md`.
- Còn tồn: cần thêm schema `Shortlist`, body cập nhật trạng thái, `ShowcaseWrite`/`CastingCallWrite`; `ApplicationCreate.photo_upload_ids` đang tối đa 10, SPEC đề xuất 5 → chờ PO chốt.

### Bổ sung SPEC — RBAC & endpoint (Antigravity qua `agy`)
- Thay 2 placeholder `[CHỜ Claude — T-004]` trong `docs/SPEC.md` bằng ma trận RBAC + bảng hợp đồng endpoint do Claude đề xuất (ghi chú chờ PO duyệt ở T-005).

### T-104 — Frontend luồng dọc nhỏ (Antigravity qua `agy --mode auto`) → `IN_REVIEW`
- Next.js 16 App Router + TS trong `frontend/`; giữ nguyên `frontend/lib/api/schema.d.ts` (Claude đã sinh lại và so md5 — trùng khớp).
- `frontend/lib/api/client.ts` dùng kiểu sinh tự động, base URL từ `NEXT_PUBLIC_API_BASE_URL`.
- Layout xanh navy (`D-010`), header có shortlist counter, footer kênh chính thức chống giả mạo (`D-011`).
- Trang `/`, `/talents` (tìm không dấu, lọc giới tính/loại vai, phân trang server đồng bộ URL), `/talents/[slug]` (404 thân thiện); đủ loading/empty/error + `data-testid`.
- Kết quả: `npm run lint` pass, `npm run build` pass; kiểm tra trình duyệt desktop 1440px & mobile 390px với backend :8000, 0 lỗi console.

### Cách chạy demo
```bash
# Backend
cd backend && .venv/Scripts/python -m uvicorn app.main:app --reload --port 8000
# Frontend
cd frontend && npm run dev   # mở http://localhost:3000/talents
# Sinh lại openapi.json + kiểu TS khi đổi schema
bash backend/scripts/gen_types.sh
```

### Việc còn mở cho PO
- T-002 / T-005: xác nhận mặc định tạm (`/contact` không cần đăng nhập, 4 role), tên pháp lý footer, hosting; duyệt ma trận RBAC & endpoint trong `SPEC.md`; chốt 5 hay 10 ảnh/đơn ứng tuyển.
- Khởi tạo git repo + remote GitHub để mở PR và cho CI chạy bước kiểm tra đồng bộ `openapi.json` ↔ TS.
- T-102: tạo staging (Supabase, Vercel, Render/Railway) và tự nhập secret thật.
- Codex chưa được giao việc (theo `D-017`, nhận T-303/T-304 ở GĐ2–3).

### PO duyệt toàn bộ GĐ0 (`D-018`) + đưa code lên GitHub
- PO duyệt: `/contact` không cần đăng nhập, 4 role, 10 ảnh/hồ sơ, 5 ảnh/đơn ứng tuyển, tên pháp lý `CÔNG TY TNHH DỊCH VỤ GIẢI TRÍ AMAZING CAST`, ma trận RBAC & endpoint. Ghi `D-018` vào `DECISIONS.md`; `SPEC.md` → `APPROVED`; T-002..T-005 → `DONE`.
- Sửa `ApplicationCreate.photo_upload_ids` tối đa 5, sinh lại `openapi.json` + TS; `16 passed`, ruff sạch.
- Khởi tạo git, đẩy lên `github.com/Hduc2005coderithfure/AmazingCast`:
  - `main`: tài liệu GĐ0.
  - `be/gd1-backend-skeleton`: T-004, T-101, T-103 (+ nhật ký này).
  - `fe/gd1-talents`: T-104, xếp chồng trên nhánh backend (merge backend trước).
- Chưa có `gh` CLI nên PR mở bằng link compare; Claude không tự merge.
