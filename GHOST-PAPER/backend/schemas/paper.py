
from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


class PaperBase(BaseModel):
    title: str
    subject_id: int
    total_marks: int = Field(gt=0)


class PaperCreate(PaperBase):
    created_by: int


class PaperResponse(PaperBase):
    id: int
    created_by: int
    status: str

    model_config = ConfigDict(from_attributes=True)


class PaperQuestionCreate(BaseModel):
    paper_id: int
    question_id: int
    question_order: int = Field(gt=0)


class PaperStatusUpdate(BaseModel):
    status: Literal["draft", "generated", "approved", "released","uploaded"]
