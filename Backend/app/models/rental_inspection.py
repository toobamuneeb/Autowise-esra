
import uuid, datetime as dt
from sqlalchemy import String, DateTime, Integer, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class RentalInspection(Base):
    __tablename__ = "rental_inspections"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    rental_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("rentals.id"))
    type: Mapped[str] = mapped_column(String(16))  # outbound/return
    photos: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    notes: Mapped[str | None]
    mileage: Mapped[int | None]
    fuel_pct: Mapped[int | None]
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=dt.datetime.utcnow)
