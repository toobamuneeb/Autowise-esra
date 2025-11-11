
import uuid, datetime as dt
from sqlalchemy import String, Integer, Boolean, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Vehicle(Base):
    __tablename__ = "vehicles"
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    vin: Mapped[str | None] = mapped_column(String(64), unique=True, nullable=True)
    plate: Mapped[str | None] = mapped_column(String(32), unique=True, nullable=True)
    type: Mapped[str] = mapped_column(String(16))  # EV/hybrid/gas
    category: Mapped[str] = mapped_column(String(32))  # EV sedan / Standard SUV / etc.
    make: Mapped[str | None]
    model: Mapped[str | None]
    year: Mapped[int | None]
    capacity: Mapped[int] = mapped_column(Integer, default=4)
    ada_capable: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(16), default="active")
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=dt.datetime.utcnow)
