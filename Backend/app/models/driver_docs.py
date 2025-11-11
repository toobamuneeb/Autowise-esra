
import uuid, datetime as dt
from sqlalchemy import String, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class DriverDoc(Base):
    __tablename__ = "driver_docs"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("users.id"))
    doc_type: Mapped[str] = mapped_column(String(64))  # license, insurance, tlc, w9, etc
    key: Mapped[str] = mapped_column(String(255))      # S3 key
    url: Mapped[str] = mapped_column(String(512))
    verified_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True))
    uploaded_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=dt.datetime.utcnow)
