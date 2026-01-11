from typing import List
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.report import Report
from app.schemas.report import ReportCreate

class ReportService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_reports(self, skip: int = 0, limit: int = 100) -> List[Report]:
        # Optimize query to create a joinedload if needed, but simple select is fine
        result = await self.db.execute(select(Report).order_by(Report.generated_at.desc()).offset(skip).limit(limit))
        return result.scalars().all()

    async def create_report(self, report_in: ReportCreate, owner_id: int) -> Report:
        db_report = Report(
            title=report_in.title,
            type=report_in.type,
            content_summary=report_in.content_summary,
            owner_id=owner_id,
            status="Generated", 
            generated_at=datetime.utcnow()
        )
        self.db.add(db_report)
        await self.db.commit()
        await self.db.refresh(db_report)
        return db_report
