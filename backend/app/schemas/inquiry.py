from datetime import datetime
from enum import StrEnum

from pydantic import EmailStr, Field

from .common import Schema


class InquiryType(StrEnum):
    CASTING = "casting"
    ADS = "ads"


class InquiryStatus(StrEnum):
    NEW = "new"
    IN_PROGRESS = "in_progress"
    DONE = "done"


class NotifyStatus(StrEnum):
    PENDING = "pending"
    SENT = "sent"
    FAILED = "failed"


class InquiryCreate(Schema):
    """Form /contact — gửi không cần đăng nhập; `website` là honeypot (phải để trống)."""

    type: InquiryType
    name: str = Field(min_length=1, max_length=120)
    company: str | None = Field(default=None, max_length=200)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=20)
    message: str = Field(min_length=1, max_length=5000)
    talent_ids: list[str] = Field(default=[], max_length=50)
    website: str | None = Field(default=None, max_length=0)


class Inquiry(Schema):
    """Chỉ trả cho admin/staff hoặc chính chủ."""

    id: str
    type: InquiryType
    name: str
    company: str | None = None
    email: EmailStr
    phone: str | None = None
    message: str
    talent_ids: list[str] = []
    status: InquiryStatus
    notify_status: NotifyStatus
    created_at: datetime
