from typing import Literal

from pydantic import EmailStr, Field

from .common import Role, Schema


class RegisterRequest(Schema):
    """Tự đăng ký chỉ chọn client|talent. Không có field `role` — bị bỏ qua nếu gửi lên."""

    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    full_name: str = Field(min_length=1, max_length=120)
    account_type: Literal["client", "talent"]


class Me(Schema):
    id: str
    email: EmailStr
    full_name: str | None = None
    role: Role


class UserAdminUpdate(Schema):
    """Chỉ admin dùng để đổi role."""

    role: Role
