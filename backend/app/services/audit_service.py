from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.audit import AuditLog
from app.schemas.audit import AuditLogCreate

class AuditService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def log_activity(self, log_in: AuditLogCreate) -> AuditLog:
        db_log = AuditLog(**log_in.dict())
        self.db.add(db_log)
        await self.db.commit()
        await self.db.refresh(db_log)
        return db_log

    async def get_logs(self, skip: int = 0, limit: int = 100) -> List[AuditLog]:
        result = await self.db.execute(select(AuditLog).order_by(AuditLog.createdAt.desc()).offset(skip).limit(limit))
        return result.scalars().all()
