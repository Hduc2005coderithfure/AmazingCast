from typing import Annotated, Literal

from pydantic import AfterValidator, Field, HttpUrl

from .common import Schema

ALLOWED_VIDEO_HOSTS = {
    "youtube.com",
    "youtu.be",
    "vimeo.com",
    "tiktok.com",
    "facebook.com",
    "fb.watch",
}
MAX_IMAGE_BYTES = 5 * 1024 * 1024


def _check_video_url(url: HttpUrl) -> HttpUrl:
    if url.scheme != "https":
        raise ValueError("video url phải dùng https")
    host = (url.host or "").lower()
    for prefix in ("www.", "m."):
        host = host.removeprefix(prefix)
    if host not in ALLOWED_VIDEO_HOSTS:
        raise ValueError("domain video không được phép (D-012)")
    return url


VideoUrl = Annotated[HttpUrl, AfterValidator(_check_video_url)]
ImageMime = Literal["image/jpeg", "image/png", "image/webp"]


class Image(Schema):
    id: str
    url: HttpUrl
    thumbnail_url: HttpUrl | None = None
    width: int | None = None
    height: int | None = None


class PresignRequest(Schema):
    filename: str = Field(min_length=1, max_length=200)
    mime: ImageMime
    size: int = Field(gt=0, le=MAX_IMAGE_BYTES)
    purpose: Literal["talent_photo", "showcase", "casting_call", "application"]


class PresignResponse(Schema):
    upload_id: str
    upload_url: HttpUrl
    expires_in: int


class ConfirmRequest(Schema):
    upload_id: str
