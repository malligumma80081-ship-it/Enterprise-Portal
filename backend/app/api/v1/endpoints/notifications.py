from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.notification import Notification, NotificationCreate
from app.services.notification_service import NotificationService

router = APIRouter()

@router.post("/", response_model=Notification)
async def create_notification(
    notif_in: NotificationCreate,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Send a notification to a user.
    """
    service = NotificationService(db)
    return await service.create_notification(notif_in)

@router.get("/{user_id}", response_model=List[Notification])
async def read_notifications(
    user_id: int,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Get notifications for a specific user.
    """
    service = NotificationService(db)
    return await service.get_notifications(user_id, skip, limit)

@router.patch("/{notif_id}/read", response_model=Notification)
async def mark_notification_read(
    notif_id: int,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Mark a notification as read.
    """
    service = NotificationService(db)
    notif = await service.mark_read(notif_id)
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")
    return notif
