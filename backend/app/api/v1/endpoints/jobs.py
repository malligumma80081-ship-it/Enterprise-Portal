from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.job import Job, JobCreate, JobUpdate
from app.schemas.job import Job, JobCreate, JobUpdate
from app.services.job_service import JobService
from app.api import deps

router = APIRouter()

@router.post("/", response_model=Job)
async def create_job(
    job_in: JobCreate,
    db: AsyncSession = Depends(get_db),
    current_user: Any = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create a new background job.
    """
    service = JobService(db)
    return await service.create_job(job_in, current_user.id)

@router.get("/", response_model=List[Job])
async def read_jobs(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: Any = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve all jobs.
    """
    service = JobService(db)
    return await service.get_jobs(user_id=current_user.id, skip=skip, limit=limit)

@router.get("/{job_id}", response_model=Job)
async def read_job(
    job_id: int,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Get job by ID.
    """
    service = JobService(db)
    job = await service.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.patch("/{job_id}", response_model=Job)
async def update_job(
    job_id: int,
    job_in: JobUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: Any = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update job status or result.
    """
    service = JobService(db)
    job = await service.update_job(job_id, job_in, user_id=current_user.id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found or permission denied")
    return job

@router.delete("/{job_id}", response_model=Any)
async def delete_job(
    job_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: Any = Depends(deps.get_current_active_user),
) -> Any:
    """
    Delete a job.
    """
    service = JobService(db)
    success = await service.delete_job(job_id, user_id=current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Job not found or permission denied")
    return {"status": "success"}
