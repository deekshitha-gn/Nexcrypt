from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import Paper, PaperQuestion, Question, User
from schemas.paper import (
    PaperCreate,
    PaperResponse,
    PaperQuestionCreate,
    PaperStatusUpdate
)
from routers.auth import get_current_user
from services.audit import log_action

router = APIRouter(prefix="/api/papers", tags=["Papers"])


@router.post("/", response_model=PaperResponse, status_code=201)
async def create_paper(
    paper_data: PaperCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_paper = Paper(**paper_data.model_dump())

    db.add(new_paper)
    await db.flush()

    await log_action(
        db,
        current_user.id,
        f"Created paper ID {new_paper.id}"
    )

    await db.commit()
    await db.refresh(new_paper)

    return new_paper


@router.get("/", response_model=list[PaperResponse])
async def get_papers(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Paper))
    return result.scalars().all()


@router.get("/{paper_id}", response_model=PaperResponse)
async def get_paper(
    paper_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Paper).where(Paper.id == paper_id)
    )

    paper = result.scalar_one_or_none()

    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")

    return paper


@router.post("/add-question", status_code=201)
async def add_question_to_paper(
    data: PaperQuestionCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    paper = await db.get(Paper, data.paper_id)
    question_exists = await db.get(Question, data.question_id)

    if not paper or not question_exists:
        raise HTTPException(
            status_code=404,
            detail="Paper or question not found"
        )

    entry = PaperQuestion(**data.model_dump())
    db.add(entry)

    await log_action(
        db,
        current_user.id,
        f"Added question {data.question_id} to paper {data.paper_id}"
    )

    await db.commit()

    return {"message": "Question added to paper successfully"}


@router.patch("/{paper_id}/status", response_model=PaperResponse)
async def update_paper_status(
    paper_id: int,
    status_data: PaperStatusUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    from database.models import Role

    paper = await db.get(Paper, paper_id)

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Paper not found"
        )

    role = await db.get(Role, current_user.role_id)
    role_name = role.name.lower() if role else ""

    allowed_transitions = {
        "draft": "uploaded",
        "uploaded": "generated",
        "generated": "approved",
        "approved": "released"
    }

    new_status = status_data.status
    expected_status = allowed_transitions.get(paper.status)

    if new_status != expected_status:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status transition from {paper.status} to {new_status}"
        )

    if paper.status in ["generated", "approved"]:
        if role_name != "admin":
            raise HTTPException(
                status_code=403,
                detail="Only admin can approve or release papers"
            )

    old_status = paper.status
    paper.status = new_status

    await log_action(
        db,
        current_user.id,
        f"Updated paper {paper_id} status from {old_status} to {new_status}"
    )

    await db.commit()
    await db.refresh(paper)

    return paper