from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.job import Job
from app.schemas.job import JobCreate, JobUpdate

class JobService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_jobs(self, user_id: int, skip: int = 0, limit: int = 100) -> List[Job]:
        # Filter by owner_id
        result = await self.db.execute(select(Job).where(Job.owner_id == user_id).offset(skip).limit(limit))
        return result.scalars().all()

    async def create_job(self, job_in: JobCreate, owner_id: int) -> Job:
        db_job = Job(
            name=job_in.name,
            type=job_in.type,
            payload=job_in.payload,
            owner_id=owner_id
        )
        self.db.add(db_job)
        await self.db.commit()
        await self.db.refresh(db_job)
        return db_job

    async def get_job(self, job_id: int) -> Job | None:
        result = await self.db.execute(select(Job).where(Job.id == job_id))
        return result.scalars().first()

    async def update_job(self, job_id: int, job_in: JobUpdate, user_id: int) -> Job | None:
        db_job = await self.get_job(job_id)
        if not db_job:
            return None
        
        # Check ownership
        if db_job.owner_id != user_id:
             return None

        if job_in.name:
            db_job.name = job_in.name
        if job_in.payload:
            db_job.payload = job_in.payload
        if job_in.status:
            db_job.status = job_in.status
        if job_in.result:
            db_job.result = job_in.result
            
        await self.db.commit()
        await self.db.refresh(db_job)
        return db_job

    async def delete_job(self, job_id: int, user_id: int) -> bool:
        db_job = await self.get_job(job_id)
        if not db_job:
            return False
        
        # Check ownership
        if db_job.owner_id != user_id:
            return False

        await self.db.delete(db_job)
        await self.db.commit()
        return True
