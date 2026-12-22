"""Ghi backend/openapi.json (indent 2, sort key ổn định). Chạy: python scripts/export_openapi.py"""

import json
import sys
from pathlib import Path

BACKEND = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND))

from app.main import app  # noqa: E402

out = BACKEND / "openapi.json"
text = json.dumps(app.openapi(), indent=2, sort_keys=True, ensure_ascii=False) + "\n"
out.write_text(text, encoding="utf-8", newline="\n")
print(f"wrote {out}")
