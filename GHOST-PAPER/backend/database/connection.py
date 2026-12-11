import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import URL
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

# Load environment variables from backend/.env
load_dotenv(Path(__file__).resolve().parent.parent / ".env")


def require(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise RuntimeError(
            f"Missing environment variable: {name}"
        )
    return value


# PostgreSQL connection URL
DATABASE_URL = URL.create(
    drivername="postgresql+asyncpg",
    username=require("DB_USER"),
    password=require("DB_PASSWORD"),
    host=require("DB_HOST"),
    port=int(require("DB_PORT")),
    database=require("DB_NAME"),
)

# Create asynchronous database engine
engine = create_async_engine(
    DATABASE_URL,
    echo=True,
    pool_pre_ping=True,
)

# Create asynchronous database sessions
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


# Base class for all database models
class Base(DeclarativeBase):
    pass


# FastAPI database dependency
async def get_db():
    async with AsyncSessionLocal() as session:
        yield session