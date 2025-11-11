
import uuid, datetime as dt
from sqlalchemy import String, DateTime, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Ride(Base):
    __tablename__ = "rides"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    booking_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("bookings.id"))
    driver_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    vehicle_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("vehicles.id"), nullable=True)
    state: Mapped[str] = mapped_column(String(32), default="assigned")
    start_at: Mapped[dt.datetime | None]
    end_at: Mapped[dt.datetime | None]
    distance_km: Mapped[float | None]
    duration_s: Mapped[float | None]
