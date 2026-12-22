from typing import Annotated

from fastapi import APIRouter, HTTPException, Query

from app.schemas import Page, TalentCard, TalentDetail, TalentFilter
from app.services import stub_data

router = APIRouter(prefix="/talents", tags=["talents"])


@router.get("", response_model=Page[TalentCard])
def list_talents(f: Annotated[TalentFilter, Query()]) -> Page[TalentCard]:
    items, total = stub_data.search_talents(f)
    cards = [TalentCard.model_validate(t.model_dump()) for t in items]
    return Page[TalentCard](items=cards, total=total, page=f.page, page_size=f.page_size)


@router.get("/{slug}", response_model=TalentDetail, responses={404: {"description": "Not found"}})
def get_talent(slug: str) -> TalentDetail:
    t = stub_data.get_talent(slug)
    if t is None:
        raise HTTPException(status_code=404, detail="Hồ sơ không tồn tại hoặc đã ẩn")
    return TalentDetail.model_validate(t.model_dump())
