from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.users import User
from app.schemas.user import UserCreate, UserResponse, Token
from app.auth.security import hash_password, verify_password, create_access_token, create_refresh_token
from app.auth.security import get_current_user
from app.auth.security import get_user_from_refresh_token
router = APIRouter(prefix="/auth", tags=["auth"])
@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "name": current_user.full_name,
        "email": current_user.email,
    }

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def signup(data: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        email=data.email,
        hashed_password=hash_password(data.password),
        full_name=data.full_name,
        account_type=data.account_type,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == form_data.username
    ).first()

    if not user or not verify_password(
        form_data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )

    access_token = create_access_token({
        "sub": str(user.id),

    })
    refresh_token = create_refresh_token({
        "sub":str(user.id)
    })

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "account_type": user.account_type,
    }
from pydantic import BaseModel
class RefreshTokenRequest(BaseModel):
    refresh_token:str
@router.post("/refresh")
def refresh_token(
    data: RefreshTokenRequest,
    db: Session = Depends(get_db),
):
    user = get_user_from_refresh_token(
        data.refresh_token,
        db
    )

    new_access_token = create_access_token({
        "sub": str(user.id)
    })

    return {
        "access_token": new_access_token,
        "token_type": "bearer",
        "account_type": user.account_type,
    }