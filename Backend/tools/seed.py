
import asyncio, uuid
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from app.core.config import settings
from app.db.base import Base
from app.models.users import User
from app.models.vehicle import Vehicle
from app.models.booking import Booking
from app.core.security import get_password_hash

async def main():
    engine = create_async_engine(settings.database_url, echo=False, future=True)
    async_session = async_sessionmaker(engine, expire_on_commit=False)
    async with async_session() as db:
        # Users
        admin = User(email="admin@swifft.org", password_hash=get_password_hash("Admin123!"), role="ADMIN")
        tenant = User(email="tenant@swifft.org", password_hash=get_password_hash("Tenant123!"), role="TENANT")
        db.add_all([admin, tenant]); await db.flush()
        # Vehicles
        v1 = Vehicle(type="EV", category="EV sedan", make="Tesla", model="Model 3", year=2023, capacity=4, ada_capable=False, plate="EV1234")
        v2 = Vehicle(type="hybrid", category="Standard SUV", make="Toyota", model="Highlander", year=2022, capacity=6, ada_capable=True, plate="HYB567")
        db.add_all([v1, v2]); await db.flush()
        # Booking
        b1 = Booking(requested_by_user_id=tenant.id, service_type="chauffeur", pickup_address="Times Square", dropoff_address="JFK")
        db.add(b1)
        await db.commit()
        print("Seeded: admin, tenant, 2 vehicles, 1 booking")

if __name__ == "__main__":
    asyncio.run(main())
