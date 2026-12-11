from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from database.connection import get_db
from database.models import Topic
from schemas.topic import TopicCreate, TopicResponse

router = APIRouter(tags=["Topics"])


@router.post("/api/topics/", response_model=TopicResponse, status_code=201)
async def create_topic(
    topic_data: TopicCreate,
    db: AsyncSession = Depends(get_db)
):
    topic = Topic(**topic_data.model_dump())
    db.add(topic)
    await db.commit()
    await db.refresh(topic)
    return topic


@router.get("/api/topics/", response_model=list[TopicResponse])
async def get_topics(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Topic))
    return result.scalars().all()


@router.get("/api/topics/{topic_id}", response_model=TopicResponse)
async def get_topic(
    topic_id: int,
    db: AsyncSession = Depends(get_db)
):
    topic = await db.get(Topic, topic_id)

    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")

    return topic