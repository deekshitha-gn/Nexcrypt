from pydantic import BaseModel, ConfigDict


class CentreCreate(BaseModel):
    centre_name: str
    centre_code: str
    address: str


class CentreResponse(BaseModel):
    id: int
    centre_name: str
    centre_code: str
    address: str
    is_active: bool

    model_config = ConfigDict(from_attributes=True)