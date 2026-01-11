from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.report import Report, ReportCreate
from app.services.report_service import ReportService
from app.api import deps
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=Report)
async def create_report(
    report_in: ReportCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Generate a new report.
    """
    service = ReportService(db)
    return await service.create_report(report_in, current_user.id)

@router.get("/", response_model=List[Report])
async def read_reports(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Retrieve all reports.
    """
    service = ReportService(db)
    return await service.get_reports(skip=skip, limit=limit)
