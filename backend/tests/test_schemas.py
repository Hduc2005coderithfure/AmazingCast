import inspect

import pytest
from pydantic import BaseModel, TypeAdapter, ValidationError

from app import schemas
from app.schemas import PresignRequest, RegisterRequest, TalentCard, TalentDetail, VideoUrl

MODELS = [
    obj
    for obj in vars(schemas).values()
    if inspect.isclass(obj) and issubclass(obj, BaseModel)
]
PRIVATE_FIELDS = {"phone", "email", "address", "internal_note"}


def test_no_cccd_fields_anywhere():
    for model in MODELS:
        for name in model.model_fields:
            low = name.lower()
            assert not any(k in low for k in ("cccd", "citizen", "id_card")), (model, name)


@pytest.mark.parametrize("model", [TalentCard, TalentDetail])
def test_public_talent_has_no_private_fields(model):
    assert PRIVATE_FIELDS.isdisjoint(model.model_fields)


def test_register_ignores_role():
    req = RegisterRequest(
        email="a@example.com",
        password="secret123",
        full_name="A",
        account_type="talent",
        role="admin",
    )
    assert not hasattr(req, "role")
    assert "role" not in req.model_dump()


def test_video_url_allowlist():
    ta = TypeAdapter(VideoUrl)
    ta.validate_python("https://www.youtube.com/watch?v=abc")
    ta.validate_python("https://youtu.be/abc")
    for bad in ("http://youtube.com/watch?v=abc", "https://evil.com/x", "https://youtube.com.evil.com/x"):
        with pytest.raises(ValidationError):
            ta.validate_python(bad)


def test_presign_limits():
    ok = {"filename": "a.jpg", "mime": "image/jpeg", "size": 1024, "purpose": "talent_photo"}
    PresignRequest(**ok)
    with pytest.raises(ValidationError):
        PresignRequest(**{**ok, "size": 5 * 1024 * 1024 + 1})
    with pytest.raises(ValidationError):
        PresignRequest(**{**ok, "mime": "image/gif"})
