from sqlalchemy import (
    String,
    Integer,
    Boolean,
    ForeignKey,
    DateTime,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.connection import Base


class Role(Base):
    __tablename__ = "roles"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    name: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )

    users = relationship("User", back_populates="role")


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    username: Mapped[str] = mapped_column(
        String(100), unique=True, nullable=False
    )

    email: Mapped[str] = mapped_column(
        String(150), unique=True, nullable=False
    )

    hashed_password: Mapped[str] = mapped_column(
        String(255), nullable=False
    )

    role_id: Mapped[int] = mapped_column(
        ForeignKey("roles.id"), nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True
    )

    created_at = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    role = relationship("Role", back_populates="users")
class Subject(Base):
    __tablename__ = "subjects"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    name: Mapped[str] = mapped_column(
        String(100), unique=True, nullable=False
    )

    description: Mapped[str | None] = mapped_column(
        String(255), nullable=True
    )

    topics = relationship(
        "Topic", back_populates="subject",
        cascade="all, delete-orphan"
    )


class Topic(Base):
    __tablename__ = "topics"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    name: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    subject_id: Mapped[int] = mapped_column(
        ForeignKey("subjects.id"), nullable=False
    )

    subject = relationship(
        "Subject", back_populates="topics"
    )

    questions = relationship(
        "Question", back_populates="topic"
    )


class Question(Base):
    __tablename__ = "questions"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    question_text: Mapped[str] = mapped_column(
        String(2000), nullable=False
    )

    option_a: Mapped[str] = mapped_column(
        String(500), nullable=False
    )

    option_b: Mapped[str] = mapped_column(
        String(500), nullable=False
    )

    option_c: Mapped[str] = mapped_column(
        String(500), nullable=False
    )

    option_d: Mapped[str] = mapped_column(
        String(500), nullable=False
    )

    correct_answer: Mapped[str] = mapped_column(
        String(1), nullable=False
    )

    marks: Mapped[int] = mapped_column(
        Integer, nullable=False
    )

    difficulty: Mapped[str] = mapped_column(
        String(20), nullable=False
    )

    topic_id: Mapped[int] = mapped_column(
        ForeignKey("topics.id"), nullable=False
    )

    created_at = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    topic = relationship(
        "Topic", back_populates="questions"
    )
class Setter(Base):
    __tablename__ = "setters"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"), unique=True, nullable=False
    )

    employee_code: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )

    department: Mapped[str] = mapped_column(
        String(100), nullable=True
    )


class Centre(Base):
    __tablename__ = "centres"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    centre_name: Mapped[str] = mapped_column(
        String(150), nullable=False
    )

    centre_code: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )

    address: Mapped[str] = mapped_column(
        String(255), nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True
    )


class Paper(Base):
    __tablename__ = "papers"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    title: Mapped[str] = mapped_column(
        String(150), nullable=False
    )

    subject_id: Mapped[int] = mapped_column(
        ForeignKey("subjects.id"), nullable=False
    )

    created_by: Mapped[int] = mapped_column(
        ForeignKey("users.id"), nullable=False
    )

    total_marks: Mapped[int] = mapped_column(
        Integer, nullable=False
    )

    status: Mapped[str] = mapped_column(
        String(30), default="draft"
    )

    created_at = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )


class PaperQuestion(Base):
    __tablename__ = "paper_questions"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    paper_id: Mapped[int] = mapped_column(
        ForeignKey("papers.id"), nullable=False
    )

    question_id: Mapped[int] = mapped_column(
        ForeignKey("questions.id"), nullable=False
    )

    question_order: Mapped[int] = mapped_column(
        Integer, nullable=False
    )
class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id"), nullable=True
    )

    action: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    details: Mapped[str | None] = mapped_column(
        String(1000), nullable=True
    )

    created_at = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )


class PaperAccessLog(Base):
    __tablename__ = "paper_access_logs"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    paper_id: Mapped[int] = mapped_column(
        ForeignKey("papers.id"), nullable=False
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"), nullable=False
    )

    action: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    accessed_at = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )