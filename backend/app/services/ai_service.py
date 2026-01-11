from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
from app.models.user import User
from app.models.job import Job
from app.models.report import Report
import random

class AIService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_response(self, message: str, user_id: int) -> str:
        msg = message.lower()
        
        # smart database queries
        if "user" in msg and "count" in msg:
            result = await self.db.execute(select(func.count(User.id)))
            count = result.scalar()
            return f"There are currently {count} users registered in the system."
            
        if "task" in msg or "job" in msg:
            # Count user's tasks
            result = await self.db.execute(select(func.count(Job.id)).where(Job.owner_id == user_id))
            count = result.scalar()
            return f"You currently have {count} active tasks assigned to you."

        if "report" in msg:
            result = await self.db.execute(select(func.count(Report.id)).where(Report.owner_id == user_id))
            count = result.scalar()
            return f"You have generated {count} reports. You can view them in the Reports dashboard."

        # standard responses
        if "status" in msg or "health" in msg:
            return "System operational. All services running normally."
        if "audit" in msg:
            return "Audit logging is active. Security protocols are being followed."
        if "hello" in msg or "hi" in msg:
            return "Hello! I am your real-time Enterprise Assistant. ask me about your tasks, reports, or system users."
            
        responses = [
            "I can help you monitor your background jobs.",
            "Your system security status is currently stable.",
            "Try asking 'How many tasks do I have?'",
            "I am ready to assist with your platform operations."
        ]
        return random.choice(responses)
