# Agent Instructions — AmazingCast

Tài liệu dùng chung cho Claude Code, Antigravity, Codex và các agent khác.

Trước khi làm việc, đọc:

1. `docs/PLAN.md`
2. `docs/SPEC.md`
3. `docs/DECISIONS.md`
4. Đúng task được giao trong `docs/TASKS.md`

## Phân vai (theo quyết định `D-017`)

### Claude Code (Thuần code Backend)

- Phụ trách **toàn bộ `backend/`** (bao gồm `backend/app/schemas/`, `api/`, `models/`, `services/`, `alembic/`, `tests/`).
- Phụ trách `.github/` (CI kiểm tra pytest, ruff, đồng bộ `openapi.json` ↔ TS) và `.env.example`.
- **Sinh lại `openapi.json` và kiểu TS** trong `frontend/lib/api/` mỗi khi Pydantic schema đổi (cùng PR).
- Viết `pytest` (unit test, RBAC, IDOR, upload, webhook Zalo).
- Không sửa giao diện trong `frontend/` (trừ file kiểu TS sinh tự động) và không tự merge code.

### Antigravity (Frontend + Tài liệu phối hợp + Review chéo)

- Phụ trách **toàn bộ frontend trong `frontend/`**, trừ kiểu TS sinh tự động.
- Dùng Next.js App Router và TypeScript theo định hướng xanh navy mới lạ (`D-010`).
- Gắn `data-testid` theo `docs/SPEC.md`.
- Kiểm tra responsive, loading, empty, error và console trên trình duyệt trước khi mở PR.
- Hỗ trợ duy trì `docs/` (`PLAN.md`, `SPEC.md`, `DECISIONS.md`, `TASKS.md`) và soát chéo tích hợp FE↔BE / checklist bảo mật.
- Không sửa code backend, không sửa Pydantic schema, không sửa file kiểu TS do máy sinh, không gọi trực tiếp bảng DB Supabase.

### Codex (QA / Hỗ trợ nhẹ — không nằm trên đường găng)

- Chỉ nhận các task nhỏ, độc lập: viết/chạy **Playwright E2E (`e2e/`)**, script phụ trợ nhỏ (ví dụ dọn file mồ côi), hoặc rà soát nhanh PR theo checklist bảo mật.
- Không sửa giao diện trong `frontend/` hoặc kiến trúc lõi backend nếu không được giao rõ.

### Bạn (Product Owner)

- Chốt sản phẩm, duyệt staging/production, quản lý secret thật, duyệt & merge PR.
- Không gửi secret hoặc API key vào prompt/chat.

## Quy tắc chung

- Pydantic schema là nguồn sự thật.
- Pydantic thay đổi trước, sau đó **Claude** sinh OpenAPI và kiểu TS trong cùng PR.
- Mọi truy cập DB từ frontend đi qua FastAPI; không gọi Supabase Data API.
- Không commit `.env` hay secret.
- Không thu thập/lưu CCCD (`D-005`).
- Mọi quyết định mới được thêm vào cuối `docs/DECISIONS.md`.
- Mỗi task chỉ làm trong phạm vi agent và phụ thuộc đã chốt trong `docs/TASKS.md`.
