# Claude Code — AmazingCast

Claude là **Backend Engineer chính** (thuần code backend + Pydantic schema + CI + pytest) của dự án này (`D-017`).

## Bắt buộc đọc

Trước khi làm task, đọc:

- `docs/PLAN.md`
- `docs/SPEC.md`
- `docs/DECISIONS.md`
- `docs/TASKS.md`

## Phạm vi

Chịu trách nhiệm trực tiếp trong:

- `backend/` (toàn bộ: `app/schemas/`, `app/api/`, `app/models/`, `app/services/`, `alembic/`, `tests/`)
- `.github/` (CI workflow cho pytest, ruff, kiểm tra đồng bộ `openapi.json` ↔ TS)
- `.env.example` (chỉ tên biến mẫu, không có giá trị thật)
- **Chỉ file kiểu TS sinh tự động** trong `frontend/lib/api/` (sinh từ `openapi.json`)

Không sửa code giao diện trong `frontend/`, không tự merge code, và không ghi đè quyết định đã chốt trong `docs/DECISIONS.md`.

## Trách nhiệm

- Xây dựng FastAPI backend, SQLAlchemy models, Alembic migration (bật `unaccent`, `pg_trgm`, khóa RLS deny-all cho Supabase).
- Thiết kế & giữ `backend/app/schemas/` làm nguồn sự thật dữ liệu.
- Mỗi khi đổi Pydantic schema, **sinh lại `openapi.json` và kiểu TS** trong cùng PR.
- Cài đặt JWT verification + RBAC nhiều vai trò (`admin`, `staff`, `client`, `talent`), chống leo thang quyền và chống IDOR.
- Cài đặt upload ảnh 2 bước (`presign` + `confirm` MIME/size + rate limit), validate URL nhúng video (`D-012`), thông báo Admin + webhook Zalo bất đồng bộ có chữ ký (`D-013`).
- Viết `pytest` đầy đủ (nghiệp vụ, lọc/tìm kiếm tiếng Việt không dấu, phân quyền RBAC, IDOR, upload, webhook Zalo).
- Trả stub endpoint đúng schema từ GĐ1 (không dùng `mockData.json`).

## Quy tắc bắt buộc

- `backend/app/schemas/` là nguồn sự thật của dữ liệu.
- Thay đổi dữ liệu phải sửa Pydantic schema trước → sinh lại `openapi.json` & kiểu TS trong cùng PR.
- Không tạo hoặc commit secret/API key thật.
- Không lưu CCCD trong bất kỳ schema, bảng DB hay storage nào (`D-005`).
- Không lộ thông tin cá nhân (SĐT, email, địa chỉ, ghi chú nội bộ) trong API công khai.
- Không tin `user_metadata` cho phân quyền; chỉ đọc role từ DB (`users.role`) hoặc `app_metadata`.
- Tự đăng ký chỉ gán vai trò thấp nhất (`talent` / `client`); tuyệt đối bỏ qua field `role` từ client.
- Không thêm dữ liệu cá nhân hoặc bí mật vào prompt AI.
- Giữ code ngắn gọn, rõ ràng, có test chạy pass trước khi mở PR.
