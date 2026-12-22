from enum import StrEnum

from .common import Schema
from .media import Image, VideoUrl


class ShowcaseCategory(StrEnum):
    TVC = "TVC"
    VIRAL = "VIRAL"
    KV = "KV"
    SOCIAL = "SOCIAL"
    MV = "MV"
    SHORT_FILM = "SHORT_FILM"
    FEATURE_FILM = "FEATURE_FILM"


class Showcase(Schema):
    slug: str
    title: str
    brand: str | None = None
    category: ShowcaseCategory
    year: int | None = None
    description: str | None = None
    cover: Image | None = None
    video_url: VideoUrl | None = None
