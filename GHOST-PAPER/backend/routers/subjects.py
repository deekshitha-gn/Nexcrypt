
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import Subject
from schemas.subject import SubjectCreate, SubjectResponse

router = APIRouter(prefix="/api/subjects", tags=["Subjects"])


@router.post("/", response_model=SubjectResponse, status_code=201)
async def create_subject(
    subject_data: SubjectCreate,
    db: AsyncSession = Depends(get_db)
):
    new_subject = Subject(
        name=subject_data.name,
        description=subject_data.description
    )

    db.add(new_subject)
    await db.commit()
    await db.refresh(new_subject)

    return new_subject


@router.get("/", response_model=list[SubjectResponse])
async def get_subjects(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Subject))
    return result.scalars().all()


@router.get("/{subject_id}", response_model=SubjectResponse)
async def get_subject(
    subject_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Subject).where(Subject.id == subject_id)
    )

    subject = result.scalar_one_or_none()

    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")

    return subject
