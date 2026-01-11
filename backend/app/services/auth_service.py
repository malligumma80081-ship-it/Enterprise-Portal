from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.auth import ApiKey
from app.schemas.auth import ApiKeyCreate, ApiKeyUpdate
import secrets
import hashlib

class AuthService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_api_key(self, key_in: ApiKeyCreate) -> tuple[ApiKey, str]:
        # Generate raw key
        raw_key = secrets.token_urlsafe(32)
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
        prefix = raw_key[:8]

        db_key = ApiKey(
            key_hash=key_hash,
            prefix=prefix,
            name=key_in.name,
            scopes=key_in.scopes,
            expires_at=key_in.expires_at,
            user_id=key_in.user_id
        )
        self.db.add(db_key)
        await self.db.commit()
        await self.db.refresh(db_key)
        return db_key, raw_key

    async def get_api_keys(self, user_id: int) -> List[ApiKey]:
        result = await self.db.execute(select(ApiKey).where(ApiKey.user_id == user_id))
        return result.scalars().all()
