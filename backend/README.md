# AmazingCast Backend (FastAPI)

Mức GĐ1: stub luồng dọc (`health`, `talents`), dữ liệu mẫu trong `app/services/stub_data.py`.

## Cài đặt

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate   |   macOS/Linux: source .venv/bin/activate
pip install -e ".[dev]"
```

Biến môi trường: copy `../.env.example` thành `backend/.env` (tự điền giá trị, không commit).

## Chạy server

```bash
uvicorn app.main:app --reload --port 8000
```

- Health: http://localhost:8000/api/v1/health
- Swagger: http://localhost:8000/docs

## Test & lint

```bash
pytest -q
ruff check .
```

## Sinh lại `openapi.json` + kiểu TS

Bắt buộc chạy mỗi khi đổi schema/endpoint (cùng PR). Cần Node + npx.

```bash
# từ thư mục gốc repo (Git Bash / macOS / Linux)
bash backend/scripts/gen_types.sh
```

Tương đương chạy tay:

```bash
python backend/scripts/export_openapi.py
npx --yes openapi-typescript@7 backend/openapi.json -o frontend/lib/api/schema.d.ts
```

CI (`.github/workflows/backend.yml`) chạy lại 2 bước trên và fail nếu file bị lệch.
