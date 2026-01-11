from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.audit import AuditLog, AuditLogCreate
from app.services.audit_service import AuditService

router = APIRouter()

@router.post("/", response_model=AuditLog)
async def create_audit_log(
    log_in: AuditLogCreate,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Manually create an audit log (System use only).
    """
    service = AuditService(db)
    return await service.log_activity(log_in)

@router.get("/", response_model=List[AuditLog])
async def read_audit_logs(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Retrieve audit logs.
    """
    service = AuditService(db)
    return await service.get_logs(skip=skip, limit=limit)
