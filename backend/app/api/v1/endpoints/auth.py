from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.auth import ApiKey, ApiKeyCreate
from app.services.auth_service import AuthService

router = APIRouter()

@router.post("/keys", response_model=dict)
async def create_api_key(
    key_in: ApiKeyCreate,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Create a new API Key. Returns the raw key only once.
    """
    service = AuthService(db)
    key_obj, raw_key = await service.create_api_key(key_in)
    return {"id": key_obj.id, "prefix": key_obj.prefix, "scopes": key_obj.scopes, "key": raw_key}

@router.get("/keys/{user_id}", response_model=List[ApiKey])
async def read_keys(
    user_id: int,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    List API keys for a user.
    """
    service = AuthService(db)
    return await service.get_api_keys(user_id)
