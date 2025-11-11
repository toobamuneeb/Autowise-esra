
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_session
from app.models.users import User
from app.schemas.common import UserCreate, UserOut

router = APIRouter()

@router.post("", response_model=UserOut)
async def create_user(data: UserCreate, db: AsyncSession = Depends(get_session)):
    u = User(email=data.email, password_hash="hashed")
    db.add(u); await db.commit(); await db.refresh(u)
    return u
