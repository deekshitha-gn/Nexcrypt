
from pydantic import BaseModel, ConfigDict


class SubjectBase(BaseModel):
    name: str
    description: str | None = None


class SubjectCreate(SubjectBase):
    pass


class SubjectResponse(SubjectBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
