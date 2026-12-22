from pydantic import EmailStr, Field

from .common import CastingRoleType, Gender, ReviewStatus, Schema
from .media import Image, VideoUrl


class TalentFilter(Schema):
    q: str | None = Field(default=None, max_length=100)
    gender: Gender | None = None
    role_type: CastingRoleType | None = None
    age_min: int | None = Field(default=None, ge=0, le=120)
    age_max: int | None = Field(default=None, ge=0, le=120)
    height_min: int | None = Field(default=None, ge=50, le=250)
    height_max: int | None = Field(default=None, ge=50, le=250)
    region: str | None = None
    tags: list[str] = []
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=20, ge=1, le=100)


class TalentCard(Schema):
    """CÔNG KHAI — không có thông tin liên hệ/cá nhân."""

    slug: str
    stage_name: str
    gender: Gender
    age: int | None = None
    height_cm: int | None = None
    region: str | None = None
    role_types: list[CastingRoleType] = []
    tags: list[str] = []
    avatar: Image | None = None


class TalentDetail(TalentCard):
    """CÔNG KHAI — không có phone/email/address/internal_note."""

    bio: str | None = None
    weight_kg: int | None = None
    measurements: str | None = None
    photos: list[Image] = []
    showreels: list[VideoUrl] = []


class TalentAdmin(TalentDetail):
    """Chỉ cho admin/staff."""

    id: str
    status: ReviewStatus
    phone: str | None = None
    email: EmailStr | None = None
    address: str | None = None
    internal_note: str | None = None


class TalentWrite(Schema):
    stage_name: str = Field(min_length=1, max_length=120)
    gender: Gender
    birth_year: int | None = Field(default=None, ge=1900, le=2100)
    height_cm: int | None = Field(default=None, ge=50, le=250)
    weight_kg: int | None = Field(default=None, ge=10, le=300)
    measurements: str | None = None
    region: str | None = None
    role_types: list[CastingRoleType] = []
    tags: list[str] = []
    bio: str | None = None
    showreels: list[VideoUrl] = []
    status: ReviewStatus = ReviewStatus.DRAFT
    phone: str | None = None
    email: EmailStr | None = None
    address: str | None = None
    internal_note: str | None = None
