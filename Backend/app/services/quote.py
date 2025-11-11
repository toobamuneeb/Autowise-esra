
from app.services.maps import maps

def price_quote_km(distance_km: float, service_type: str = "chauffeur") -> int:
    # simple tariff: base + per-km; return cents
    base = 1500 if service_type == "chauffeur" else 1000
    per_km = 250 if service_type == "chauffeur" else 180
    return int(base + per_km * max(distance_km, 1.0))
