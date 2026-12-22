from enum import StrEnum

from pydantic import BaseModel, ConfigDict, Field


class Schema(BaseModel):
    """Base cho mọi schema: bỏ qua field lạ (vd `role` client tự gửi), đọc được từ ORM."""

    model_config = ConfigDict(extra="ignore", from_attributes=True)


class Role(StrEnum):
    ADMIN = "admin"
    STAFF = "staff"
    CLIENT = "client"
    TALENT = "talent"


class Gender(StrEnum):
    MALE = "male"
    FEMALE = "female"
    OTHER = "other"


class CastingRoleType(StrEnum):
    MAIN = "MAIN"
    SUPPORT = "SUPPORT"
    BODY_DOUBLE = "BODY_DOUBLE"


class ReviewStatus(StrEnum):
    DRAFT = "draft"
    PENDING = "pending"
    PUBLISHED = "published"
    HIDDEN = "hidden"


class Page[T](Schema):
    items: list[T]
    total: int = Field(ge=0)
    page: int = Field(ge=1)
    page_size: int = Field(ge=1, le=100)
