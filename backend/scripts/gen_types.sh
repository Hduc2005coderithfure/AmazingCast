#!/usr/bin/env bash
# Sinh lại openapi.json + kiểu TS. Chạy từ bất kỳ đâu: bash backend/scripts/gen_types.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PY="${PYTHON:-python}"
[ -x "$ROOT/backend/.venv/Scripts/python.exe" ] && PY="$ROOT/backend/.venv/Scripts/python.exe"
[ -x "$ROOT/backend/.venv/bin/python" ] && PY="$ROOT/backend/.venv/bin/python"
"$PY" "$ROOT/backend/scripts/export_openapi.py"
mkdir -p "$ROOT/frontend/lib/api"
cd "$ROOT"
npx --yes openapi-typescript@7 backend/openapi.json -o frontend/lib/api/schema.d.ts
