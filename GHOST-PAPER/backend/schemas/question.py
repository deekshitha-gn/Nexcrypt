
from pydantic import BaseModel, ConfigDict, Field, field_validator
from typing import Literal


class QuestionBase(BaseModel):
    question_text: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: Literal["A", "B", "C", "D"]
    marks: int = Field(gt=0)
    difficulty: Literal["easy", "medium", "hard"]
    topic_id: int


class QuestionCreate(QuestionBase):
    pass


class QuestionResponse(QuestionBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
