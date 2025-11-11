
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from pydantic import BaseModel
from app.db.session import get_session
from app.deps import get_current_user, require_roles
from app.models.rental import Rental
from app.models.rental_inspection import RentalInspection

router = APIRouter()

class RentalCreate(BaseModel):
    vehicle_id: str
    pickup_at: str
    pickup_location: str

class RentalOut(BaseModel):
    id: str
    vehicle_id: str
    status: str
    class Config: from_attributes = True

@router.get("", response_model=List[RentalOut])
async def list_my_rentals(user=Depends(get_current_user), db: AsyncSession = Depends(get_session)):
    res = await db.execute(select(Rental).where(Rental.user_id == user.id))
    return res.scalars().all()

@router.post("", response_model=RentalOut)
async def create_rental(payload: RentalCreate, user=Depends(get_current_user), db: AsyncSession = Depends(get_session)):
    r = Rental(vehicle_id=payload.vehicle_id, user_id=user.id, pickup_at=payload.pickup_at, pickup_location=payload.pickup_location)
    db.add(r); await db.commit(); await db.refresh(r)
    return r

class InspectionCreate(BaseModel):
    rental_id: str
    type: str
    photos: dict | None = None
    notes: str | None = None
    mileage: int | None = None
    fuel_pct: int | None = None

@router.post("/inspection")
async def add_inspection(payload: InspectionCreate, user=Depends(get_current_user), db: AsyncSession = Depends(get_session)):
    insp = RentalInspection(**payload.model_dump())
    db.add(insp); await db.commit()
    return {"ok": True}
