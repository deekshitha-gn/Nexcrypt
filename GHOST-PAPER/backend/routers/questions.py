
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import Question
from schemas.question import QuestionCreate, QuestionResponse

router = APIRouter(prefix="/api/questions", tags=["Questions"])


@router.post("/", response_model=QuestionResponse, status_code=201)
async def create_question(
    question_data: QuestionCreate,
    db: AsyncSession = Depends(get_db)
):
    new_question = Question(**question_data.model_dump())

    db.add(new_question)
    await db.commit()
    await db.refresh(new_question)

    return new_question


@router.get("/", response_model=list[QuestionResponse])
async def get_questions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Question))
    return result.scalars().all()


@router.get("/{question_id}", response_model=QuestionResponse)
async def get_question(
    question_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Question).where(Question.id == question_id)
    )

    question = result.scalar_one_or_none()

    if not question:
        raise HTTPException(status_code=404, detail="Question not found")

    return question
