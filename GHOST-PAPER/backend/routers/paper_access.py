from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import PaperAccessLog, Paper, User
from schemas.paper_access import (
    PaperAccessCreate,
    PaperAccessResponse
)
from routers.auth import get_current_user

router = APIRouter(
    prefix="/api/paper-access",
    tags=["Paper Access"]
)


@router.post("/", response_model=PaperAccessResponse, status_code=201)
async def create_paper_access(
    data: PaperAccessCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    paper = await db.get(Paper, data.paper_id)

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Paper not found"
        )

    access_log = PaperAccessLog(
        paper_id=data.paper_id,
        user_id=current_user.id,
        action=data.action
    )

    db.add(access_log)
    await db.commit()
    await db.refresh(access_log)

    return access_log


@router.get("/", response_model=list[PaperAccessResponse])
async def get_paper_access_logs(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(PaperAccessLog).order_by(
            PaperAccessLog.id.desc()
        )
    )

    return result.scalars().all()