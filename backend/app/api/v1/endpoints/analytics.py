from fastapi import APIRouter, Depends
from typing import Any, List, Dict

router = APIRouter()

@router.get("/", response_model=Dict[str, Any])
async def get_analytics(
    start_date: str | None = None,
    end_date: str | None = None,
) -> Any:
    """
    Get analytics data.
    """
    # Mock data
    return {
        "period": f"{start_date} to {end_date}",
        "data": [
            {"date": "2024-01-01", "value": 100},
            {"date": "2024-01-02", "value": 120},
        ]
    }

@router.get("/dashboard-stats", response_model=Dict[str, Any])
async def get_dashboard_stats() -> Any:
    """
    Get dashboard statistics.
    """
    # Mock data
    return {
        "total_tasks": 15,
        "completed_tasks": 7,
        "revenue": 12500,
        "active_projects": 3
    }
