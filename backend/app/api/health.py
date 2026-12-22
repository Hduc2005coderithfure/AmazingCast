from fastapi import APIRouter

from app.schemas import Schema

router = APIRouter(tags=["health"])


class Health(Schema):
    status: str


@router.get("/health", response_model=Health)
def health() -> Health:
    return Health(status="ok")
