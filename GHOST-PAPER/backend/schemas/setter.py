from pydantic import BaseModel, ConfigDict


class SetterCreate(BaseModel):
    user_id: int
    employee_code: str
    department: str | None = None


class SetterResponse(BaseModel):
    id: int
    user_id: int
    employee_code: str
    department: str | None = None

    model_config = ConfigDict(from_attributes=True)