
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.db.session import get_session
from app.deps import get_current_user
from app.models.support import SupportTicket
from app.schemas.common import SupportCreate, SupportOut
import uuid

router = APIRouter()

@router.post("/tickets", response_model=SupportOut)
async def create_ticket(data: SupportCreate, db: AsyncSession = Depends(get_session), user=Depends(get_current_user)):
    t = SupportTicket(created_by_user_id=user.id, subject=data.subject, body=data.body)
    db.add(t); await db.commit(); await db.refresh(t)
    return t
