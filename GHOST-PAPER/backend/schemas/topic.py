from pydantic import BaseModel, ConfigDict


class TopicBase(BaseModel):
    name: str
    subject_id: int


class TopicCreate(TopicBase):
    pass


class TopicResponse(TopicBase):
    id: int

    model_config = ConfigDict(from_attributes=True)