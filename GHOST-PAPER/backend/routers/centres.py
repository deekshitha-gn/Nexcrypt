from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database.connection import get_db
from database.models import Centre, User
from schemas.centre import CentreCreate, CentreResponse
from routers.permissions import require_role

router = APIRouter(prefix="/api/centres", tags=["Centres"])


@router.post("/", response_model=CentreResponse, status_code=201)
async def create_centre(
    centre_data: CentreCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    existing = await db.execute(
        select(Centre).where(
            Centre.centre_code == centre_data.centre_code
        )
    )

    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=409,
            detail="Centre code already exists"
        )

    new_centre = Centre(**centre_data.model_dump())

    db.add(new_centre)
    await db.commit()
    await db.refresh(new_centre)

    return new_centre


@router.get("/", response_model=list[CentreResponse])
async def get_centres(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    result = await db.execute(select(Centre))
    return result.scalars().all()


@router.get("/{centre_id}", response_model=CentreResponse)
async def get_centre(
    centre_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    centre = await db.get(Centre, centre_id)

    if not centre:
        raise HTTPException(
            status_code=404,
            detail="Centre not found"
        )

    return centre