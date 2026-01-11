from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.user import User
from app.schemas.user import UserCreate

class UserService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_users(self, skip: int = 0, limit: int = 100) -> List[User]:
        result = await self.db.execute(select(User).offset(skip).limit(limit))
        return result.scalars().all()

    async def create_user(self, user_in: UserCreate) -> User:
        from app.core.security import get_password_hash
        db_user = User(
            email=user_in.email,
            hashed_password=get_password_hash(user_in.password), 
            full_name=user_in.full_name,
            is_superuser=user_in.is_superuser,
            role=user_in.role
        )
        self.db.add(db_user)
        await self.db.commit()
        await self.db.refresh(db_user)
        return db_user

    async def update_user(self, user: User, user_in: object) -> User:
        update_data = user_in.dict(exclude_unset=True)
        if "password" in update_data and update_data["password"]:
            from app.core.security import get_password_hash
            hashed_password = get_password_hash(update_data["password"])
            del update_data["password"]
            update_data["hashed_password"] = hashed_password
        
        for field, value in update_data.items():
            setattr(user, field, value)
            
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user
