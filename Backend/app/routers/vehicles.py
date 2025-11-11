
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_session
from app.deps import require_roles, get_current_user
from app.models.vehicle import Vehicle
from app.schemas.common import VehicleCreate, VehicleOut
from typing import List

router = APIRouter()

@router.get("", response_model=List[VehicleOut], dependencies=[Depends(get_current_user)])
async def list_vehicles(db: AsyncSession = Depends(get_session)):
    res = await db.execute(select(Vehicle))
    return res.scalars().all()

@router.post("", response_model=VehicleOut, dependencies=[Depends(require_roles("ADMIN","DISPATCH"))])
async def create_vehicle(data: VehicleCreate, db: AsyncSession = Depends(get_session)):
    v = Vehicle(**data.model_dump())
    db.add(v); await db.commit(); await db.refresh(v)
    return v

