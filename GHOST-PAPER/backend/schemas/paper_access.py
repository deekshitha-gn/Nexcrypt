from pydantic import BaseModel, ConfigDict


class PaperAccessCreate(BaseModel):
    paper_id: int
    action: str


class PaperAccessResponse(BaseModel):
    id: int
    paper_id: int
    user_id: int
    action: str

    model_config = ConfigDict(from_attributes=True)