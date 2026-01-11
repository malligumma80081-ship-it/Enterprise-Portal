from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.notification import Notification
from app.schemas.notification import NotificationCreate, NotificationUpdate
from datetime import datetime

class NotificationService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_notification(self, notif_in: NotificationCreate) -> Notification:
        db_notif = Notification(**notif_in.dict())
        self.db.add(db_notif)
        await self.db.commit()
        await self.db.refresh(db_notif)
        return db_notif

    async def get_notifications(self, user_id: int, skip: int = 0, limit: int = 100) -> List[Notification]:
        result = await self.db.execute(
            select(Notification)
            .where(Notification.user_id == user_id)
            .order_by(Notification.createdAt.desc())
            .offset(skip)
            .limit(limit)
        )
        return result.scalars().all()

    async def mark_read(self, notif_id: int) -> Notification | None:
        result = await self.db.execute(select(Notification).where(Notification.id == notif_id))
        notif = result.scalars().first()
        if notif:
            notif.is_read = True
            notif.read_at = datetime.utcnow().isoformat()
            await self.db.commit()
            await self.db.refresh(notif)
        return notif
