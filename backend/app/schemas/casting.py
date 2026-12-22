from datetime import date, datetime
from enum import StrEnum

from pydantic import Field

from .common import CastingRoleType, Schema
from .media import Image


class CastingStatus(StrEnum):
    OPEN = "open"
    CLOSED = "closed"


class ApplicationStatus(StrEnum):
    SUBMITTED = "submitted"
    REVIEWING = "reviewing"
    SHORTLISTED = "shortlisted"
    REJECTED = "rejected"


class CastingCall(Schema):
    slug: str
    title: str
    status: CastingStatus
    role_types: list[CastingRoleType] = []
    age_min: int | None = None
    age_max: int | None = None
    fitting_date: date | None = None
    shooting_date: date | None = None
    requirements: str | None = None
    reference_images: list[Image] = []


class ApplicationCreate(Schema):
    """user_id lấy từ JWT, không nhận từ client."""

    role_type: CastingRoleType
    message: str | None = Field(default=None, max_length=2000)
    photo_upload_ids: list[str] = Field(default=[], max_length=5)


class Application(Schema):
    id: str
    casting_call_slug: str
    role_type: CastingRoleType
    message: str | None = None
    status: ApplicationStatus
    created_at: datetime
