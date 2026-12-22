from datetime import datetime

from .common import Schema


class AuditLog(Schema):
    id: str
    actor_id: str
    action: str
    target_type: str
    target_id: str | None = None
    created_at: datetime
