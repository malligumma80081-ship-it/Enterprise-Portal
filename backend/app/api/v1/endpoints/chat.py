from typing import Any
from fastapi import APIRouter, Depends
from app.schemas.ai_chat import ChatRequest, ChatResponse
from app.services.ai_service import AIService
from app.db.session import get_db
from sqlalchemy.ext.asyncio import AsyncSession
from app.api import deps
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=ChatResponse)
async def chat_with_ai(
    chat_in: ChatRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Chat with the Enterprise AI Assistant (Requires Auth).
    """
    service = AIService(db)
    response_text = await service.get_response(chat_in.message, current_user.id)
    return {"response": response_text}
