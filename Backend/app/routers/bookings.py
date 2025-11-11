
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.db.session import get_session
from app.deps import get_current_user
from app.models.booking import Booking
from app.schemas.common import BookingCreate, BookingOut
import uuid

router = APIRouter()

@router.get("", response_model=List[BookingOut], dependencies=[Depends(get_current_user)])
async def list_bookings(db: AsyncSession = Depends(get_session)):
    res = await db.execute(select(Booking))
    return res.scalars().all()

@router.post("", response_model=BookingOut)
async def create_booking(data: BookingCreate, db: AsyncSession = Depends(get_session), user=Depends(get_current_user)):
    b = Booking(requested_by_user_id=user.id, **data.model_dump())
    db.add(b); await db.commit(); await db.refresh(b)
    return b
