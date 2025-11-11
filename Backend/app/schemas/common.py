
from pydantic import BaseModel, EmailStr
from typing import Optional
import uuid, datetime as dt

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None

class UserOut(BaseModel):
    id: uuid.UUID
    email: EmailStr
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    role: str
    class Config: from_attributes = True

class VehicleCreate(BaseModel):
    type: str
    category: str
    make: Optional[str] = None
    model: Optional[str] = None
    year: Optional[int] = None
    capacity: int = 4
    ada_capable: bool = False
    plate: Optional[str] = None
    vin: Optional[str] = None

class VehicleOut(BaseModel):
    id: uuid.UUID
    type: str
    category: str
    plate: Optional[str]
    class Config: from_attributes = True

class BookingCreate(BaseModel):
    service_type: str
    pickup_at: Optional[dt.datetime] = None
    pickup_address: Optional[str] = None
    dropoff_address: Optional[str] = None
    passengers: int = 1
    vehicle_category: Optional[str] = None
    ada_required: bool = False

class BookingOut(BaseModel):
    id: uuid.UUID
    status: str
    service_type: str
    pickup_at: Optional[dt.datetime]
    vehicle_category: Optional[str]
    class Config: from_attributes = True

class SupportCreate(BaseModel):
    subject: str
    body: str

class SupportOut(BaseModel):
    id: uuid.UUID
    subject: str
    status: str
    class Config: from_attributes = True
