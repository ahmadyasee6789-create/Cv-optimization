from pydantic import BaseModel, EmailStr
from datetime import datetime
from app.models.users import AccountType


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str | None = None
    account_type: AccountType = AccountType.candidate


class UserResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: str | None
    account_type: AccountType
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    account_type: str