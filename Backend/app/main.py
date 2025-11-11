
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.logging import RequestIDMiddleware
from app.routers import auth, users, vehicles, bookings, rides, support, properties, payments, files, driver_docs, rentals, quote

app = FastAPI(title="SWIFFT API")
app.add_middleware(RequestIDMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health():
    return {"status": "ok"}

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(vehicles.router, prefix="/api/vehicles", tags=["vehicles"])
app.include_router(bookings.router, prefix="/api/bookings", tags=["bookings"])
app.include_router(rides.router, prefix="/api/rides", tags=["rides"])
app.include_router(support.router, prefix="/api/support", tags=["support"])
app.include_router(properties.router, prefix="/api/housing", tags=["housing"])
app.include_router(payments.router, prefix="/api/payments", tags=["payments"])
app.include_router(files.router, prefix="/api/files", tags=["files"])
app.include_router(driver_docs.router, prefix="/api/driver-docs", tags=["driver_docs"])
app.include_router(rentals.router, prefix="/api/rentals", tags=["rentals"])
app.include_router(quote.router, prefix="/api/quote", tags=["quote"])
