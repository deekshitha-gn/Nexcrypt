import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# Load backend/.env no matter where the app is started from
load_dotenv(Path(__file__).resolve().parent.parent / ".env")


def _require(name: str) -> str:
    """Read a setting from .env, or stop with a clear message if it is missing."""
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing environment variable: {name} (check backend/.env)")
    return value


# URL.create safely handles special characters in the password
DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=_require("DB_USER"),
    password=_require("DB_PASSWORD"),
    host=_require("DB_HOST"),
    port=int(_require("DB_PORT")),
    database=_require("DB_NAME"),
)

# The engine manages connections to PostgreSQL
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# Each API request gets its own session (a conversation with the database)
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)


class Base(DeclarativeBase):
    """All database models (Step 4) will inherit from this class."""
    pass


def get_db():
    """FastAPI dependency: opens a session, then always closes it."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()