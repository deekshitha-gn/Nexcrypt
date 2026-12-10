from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import Setter, User
from schemas.setter import SetterCreate, SetterResponse
from routers.permissions import require_role

router = APIRouter(prefix="/api/setters", tags=["Setters"])


@router.post("/", response_model=SetterResponse, status_code=201)
async def create_setter(
    setter_data: SetterCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    user = await db.get(User, setter_data.user_id)

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    existing = await db.execute(
        select(Setter).where(
            (Setter.user_id == setter_data.user_id) |
            (Setter.employee_code == setter_data.employee_code)
        )
    )

    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=409,
            detail="Setter already exists or employee code is used"
        )

    new_setter = Setter(**setter_data.model_dump())

    db.add(new_setter)
    await db.commit()
    await db.refresh(new_setter)

    return new_setter


@router.get("/", response_model=list[SetterResponse])
async def get_setters(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    result = await db.execute(select(Setter))
    return result.scalars().all()


@router.get("/{setter_id}", response_model=SetterResponse)
async def get_setter(
    setter_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    setter = await db.get(Setter, setter_id)

    if not setter:
        raise HTTPException(
            status_code=404,
            detail="Setter not found"
        )

    return setter