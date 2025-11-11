
import uuid, datetime as dt
from sqlalchemy import String, DateTime, Integer, Boolean, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Rental(Base):
    __tablename__ = "rentals"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    booking_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("bookings.id"))
    vehicle_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("vehicles.id"))
    user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("users.id"))
    pickup_at: Mapped[dt.datetime]
    return_at: Mapped[dt.datetime | None]
    pickup_location: Mapped[str]
    return_location: Mapped[str | None]
    status: Mapped[str] = mapped_column(String(16), default="reserved")  # reserved/active/closed/cancelled
