"""Dữ liệu mẫu GĐ1 (thay bằng DB ở T-202). Lưu dạng TalentAdmin (có PII giả) để test
chứng minh API công khai không lộ phone/email/address/internal_note."""

import unicodedata

from app.schemas import CastingRoleType, Gender, ReviewStatus, TalentAdmin, TalentFilter

M, S, B = CastingRoleType.MAIN, CastingRoleType.SUPPORT, CastingRoleType.BODY_DOUBLE
HIDDEN = ReviewStatus.HIDDEN


def _img(slug: str, n: int = 0) -> dict:
    seed = f"{slug}-{n}" if n else slug
    return {"id": f"img-{seed}", "url": f"https://picsum.photos/seed/{seed}/600/800"}


def _t(i, slug, name, gender, age, height, region, roles, tags, status=ReviewStatus.PUBLISHED):
    return TalentAdmin(
        id=f"t-{i}",
        slug=slug,
        stage_name=name,
        gender=gender,
        age=age,
        height_cm=height,
        weight_kg=height - 110,
        region=region,
        role_types=roles,
        tags=tags,
        avatar=_img(slug),
        photos=[_img(slug, 1), _img(slug, 2)],
        showreels=["https://www.youtube.com/watch?v=dQw4w9WgXcQ"],
        bio=f"{name} — diễn viên mẫu (dữ liệu demo).",
        status=status,
        phone="0900000000",
        email=f"{slug}@example.com",
        address="Địa chỉ nội bộ (demo)",
        internal_note="Ghi chú nội bộ (demo)",
    )


TALENTS: list[TalentAdmin] = [
    _t(1, "nguyen-van-an", "Nguyễn Văn An", Gender.MALE, 28, 175, "TP.HCM", [M], ["võ thuật"]),
    _t(2, "tran-thi-bich", "Trần Thị Bích", Gender.FEMALE, 24, 165, "TP.HCM", [M, S], ["múa"]),
    _t(3, "le-hoang-duc", "Lê Hoàng Đức", Gender.MALE, 35, 170, "Hà Nội", [S], ["MC"]),
    _t(4, "pham-thu-ha", "Phạm Thu Hà", Gender.FEMALE, 30, 168, "Đà Nẵng", [B], ["tay đẹp"]),
    _t(5, "nguyen-thi-mai", "Nguyễn Thị Mai", Gender.FEMALE, 21, 160, "TP.HCM", [S], ["hát"]),
    _t(6, "dang-quoc-bao", "Đặng Quốc Bảo", Gender.MALE, 26, 180, "TP.HCM", [M, B], ["gym"]),
    _t(7, "vo-minh-tuan", "Võ Minh Tuấn", Gender.MALE, 40, 172, "Cần Thơ", [S, B], ["lái xe"]),
    _t(8, "hidden-demo", "Hồ Sơ Ẩn", Gender.FEMALE, 22, 158, "TP.HCM", [M], [], HIDDEN),
]


def normalize(text: str) -> str:
    """Bỏ dấu tiếng Việt + đ/Đ → d, chữ thường."""
    text = text.replace("đ", "d").replace("Đ", "D")
    text = unicodedata.normalize("NFD", text)
    return "".join(c for c in text if unicodedata.category(c) != "Mn").lower().strip()


def _match(t: TalentAdmin, f: TalentFilter) -> bool:
    if f.q and normalize(f.q) not in normalize(f"{t.stage_name} {' '.join(t.tags)}"):
        return False
    if f.gender and t.gender != f.gender:
        return False
    if f.role_type and f.role_type not in t.role_types:
        return False
    if f.region and normalize(f.region) != normalize(t.region or ""):
        return False
    if f.tags and not set(map(normalize, f.tags)) <= set(map(normalize, t.tags)):
        return False
    checks = [
        (f.height_min, t.height_cm, lambda lim, v: v >= lim),
        (f.height_max, t.height_cm, lambda lim, v: v <= lim),
        (f.age_min, t.age, lambda lim, v: v >= lim),
        (f.age_max, t.age, lambda lim, v: v <= lim),
    ]
    return all(lim is None or (v is not None and ok(lim, v)) for lim, v, ok in checks)


def _published() -> list[TalentAdmin]:
    return [t for t in TALENTS if t.status == ReviewStatus.PUBLISHED]


def search_talents(f: TalentFilter) -> tuple[list[TalentAdmin], int]:
    found = [t for t in _published() if _match(t, f)]
    start = (f.page - 1) * f.page_size
    return found[start : start + f.page_size], len(found)


def get_talent(slug: str) -> TalentAdmin | None:
    return next((t for t in _published() if t.slug == slug), None)
