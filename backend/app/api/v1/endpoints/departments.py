from fastapi import APIRouter
from typing import Any, List, Dict

router = APIRouter()

@router.get("/", response_model=List[Dict[str, Any]])
async def get_departments() -> Any:
    """
    Get all departments.
    """
    # Mock data
    return [
        {"id": 1, "name": "Engineering", "head": "Alice"},
        {"id": 2, "name": "HR", "head": "Bob"},
        {"id": 3, "name": "Sales", "head": "Charlie"},
        {"id": 4, "name": "Marketing", "head": "Diana"},
    ]
