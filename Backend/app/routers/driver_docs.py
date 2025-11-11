
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_session
from app.deps import get_current_user, require_roles
from app.models.driver_docs import DriverDoc
from pydantic import BaseModel
from typing import List

router = APIRouter()

class DocCreate(BaseModel):
    doc_type: str
    key: str
    url: str

class DocOut(BaseModel):
    id: str
    doc_type: str
    url: str
    verified_at: str | None = None
    class Config: from_attributes = True

@router.get("", response_model=List[DocOut])
async def my_docs(user=Depends(get_current_user), db: AsyncSession = Depends(get_session)):
    res = await db.execute(select(DriverDoc).where(DriverDoc.user_id == user.id))
    return res.scalars().all()

@router.post("", response_model=DocOut)
async def add_doc(payload: DocCreate, user=Depends(get_current_user), db: AsyncSession = Depends(get_session)):
    d = DriverDoc(user_id=user.id, doc_type=payload.doc_type, key=payload.key, url=payload.url)
    db.add(d); await db.commit(); await db.refresh(d)
    return d

@router.post("/{doc_id}/verify", dependencies=[Depends(require_roles("ADMIN","DISPATCH"))])
async def verify_doc(doc_id: str, db: AsyncSession = Depends(get_session)):
    res = await db.execute(select(DriverDoc).where(DriverDoc.id == doc_id))
    d = res.scalar_one_or_none()
    if not d: return {"ok": False}
    from datetime import datetime
    d.verified_at = datetime.utcnow()
    await db.commit()
    return {"ok": True}


@router.get("/admin", dependencies=[Depends(require_roles("ADMIN","DISPATCH"))])
async def admin_docs(verified: bool | None = None, doc_type: str | None = None, db: AsyncSession = Depends(get_session)):
    from sqlalchemy import and_
    conds = []
    if verified is True:
        conds.append(DriverDoc.verified_at.is_not(None))
    if verified is False:
        conds.append(DriverDoc.verified_at.is_(None))
    if doc_type:
        conds.append(DriverDoc.doc_type == doc_type)
    q = select(DriverDoc)
    if conds:
        q = q.where(and_(*conds))
    res = await db.execute(q)
    return res.scalars().all()
