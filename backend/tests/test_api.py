import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)
PII_KEYS = {"phone", "email", "address", "internal_note"}
ADMIN_ONLY_KEYS = {"id", "status"}  # chỉ có ở TalentAdmin


def _keys(obj) -> set[str]:
    if isinstance(obj, dict):
        return set(obj) | {k for v in obj.values() for k in _keys(v)}
    if isinstance(obj, list):
        return {k for v in obj for k in _keys(v)}
    return set()


def test_health():
    r = client.get("/api/v1/health")
    assert r.status_code == 200 and r.json() == {"status": "ok"}


def test_list_pagination():
    r = client.get("/api/v1/talents", params={"page": 1, "page_size": 3})
    body = r.json()
    assert r.status_code == 200
    assert len(body["items"]) == 3 and body["total"] == 7  # 1 hồ sơ ẩn bị loại
    r2 = client.get("/api/v1/talents", params={"page": 3, "page_size": 3}).json()
    assert len(r2["items"]) == 1


def test_filter_role_type():
    items = client.get("/api/v1/talents", params={"role_type": "BODY_DOUBLE"}).json()["items"]
    assert items and all("BODY_DOUBLE" in t["role_types"] for t in items)


@pytest.mark.parametrize("q", ["nguyen", "NGUYEN", "Nguyễn"])
def test_search_unaccented(q):
    items = client.get("/api/v1/talents", params={"q": q}).json()["items"]
    names = {t["stage_name"] for t in items}
    assert names == {"Nguyễn Văn An", "Nguyễn Thị Mai"}


def test_search_d_stroke():
    items = client.get("/api/v1/talents", params={"q": "duc"}).json()["items"]
    assert [t["stage_name"] for t in items] == ["Lê Hoàng Đức"]


def test_detail_ok_and_404():
    r = client.get("/api/v1/talents/nguyen-van-an")
    assert r.status_code == 200 and r.json()["stage_name"] == "Nguyễn Văn An"
    assert client.get("/api/v1/talents/khong-ton-tai").status_code == 404
    assert client.get("/api/v1/talents/hidden-demo").status_code == 404


def test_invalid_query_422():
    assert client.get("/api/v1/talents", params={"page_size": 1000}).status_code == 422


def test_public_responses_have_no_private_keys():
    lst = client.get("/api/v1/talents", params={"page_size": 100}).json()
    detail = client.get("/api/v1/talents/tran-thi-bich").json()
    assert PII_KEYS.isdisjoint(_keys(lst)) and PII_KEYS.isdisjoint(_keys(detail))
    for t in [*lst["items"], detail]:
        assert ADMIN_ONLY_KEYS.isdisjoint(t), t.keys()
