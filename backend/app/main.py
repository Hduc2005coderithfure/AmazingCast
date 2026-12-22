from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import health, talents
from app.core.config import settings

API_PREFIX = "/api/v1"

app = FastAPI(title="AmazingCast API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api = APIRouter(prefix=API_PREFIX)
api.include_router(health.router)
api.include_router(talents.router)
app.include_router(api)
