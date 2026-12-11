
from pydantic import BaseModel, ConfigDict, EmailStr


# Common user fields
class UserBase(BaseModel):
    username: str
    email: EmailStr


# Used when creating a new user
class UserCreate(UserBase):
    password: str
    role_id: int


# Used when returning user details
class UserResponse(UserBase):
    id: int
    role_id: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


# Used for login
class UserLogin(BaseModel):
    email: EmailStr
    password: str
