
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.deps import get_current_user
from app.services.maps import maps
from app.services.quote import price_quote_km

router = APIRouter()

class QuoteIn(BaseModel):
    origin: tuple[float,float]
    destination: tuple[float,float]
    service_type: str = "chauffeur"

@router.post("")
def quote(data: QuoteIn, user=Depends(get_current_user)):
    # placeholder: rough 'as the crow flies' distance
    from math import sqrt
    dx = data.origin[0] - data.destination[0]
    dy = data.origin[1] - data.destination[1]
    distance_km = (dx*dx + dy*dy) ** 0.5 * 111.0
    cents = price_quote_km(distance_km, data.service_type)
    return {"distance_km": round(distance_km, 2), "amount_cents": cents, "currency": "usd"}
