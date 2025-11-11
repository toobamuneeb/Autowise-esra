
import uuid, datetime as dt
from sqlalchemy import String, Integer, Boolean, DateTime, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base

class Booking(Base):
    __tablename__ = "bookings"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    requested_by_user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("users.id"))
    service_type: Mapped[str] = mapped_column(String(32)) # chauffeur, self_drive_rental, tenant_mobility, shuttle
    pickup_at: Mapped[dt.datetime | None]
    pickup_address: Mapped[str | None]
    pickup_lat: Mapped[float | None]
    pickup_lng: Mapped[float | None]
    dropoff_address: Mapped[str | None]
    dropoff_lat: Mapped[float | None]
    dropoff_lng: Mapped[float | None]
    passengers: Mapped[int] = mapped_column(Integer, default=1)
    vehicle_category: Mapped[str | None]
    ada_required: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(16), default="pending")
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=dt.datetime.utcnow)
