
from typing import Tuple
import os, math, httpx

MAPBOX_TOKEN = os.getenv("MAPBOX_TOKEN")

def _haversine_km(a: tuple[float,float], b: tuple[float,float]) -> float:
    R=6371.0
    lat1, lon1 = math.radians(a[0]), math.radians(a[1])
    lat2, lon2 = math.radians(b[0]), math.radians(b[1])
    dlat = lat2-lat1; dlon = lon2-lon1
    h = math.sin(dlat/2)**2 + math.cos(lat1)*math.cos(lat2)*math.sin(dlon/2)**2
    return 2*R*math.asin(math.sqrt(h))

class MapsAdapter:
    async def geocode(self, address: str) -> Tuple[float, float]:
        if MAPBOX_TOKEN and address:
            url = f"https://api.mapbox.com/geocoding/v5/mapbox.places/{address}.json"
            async with httpx.AsyncClient(timeout=10) as client:
                r = await client.get(url, params={"access_token": MAPBOX_TOKEN, "limit": 1})
                if r.status_code == 200 and r.json().get("features"):
                    lon, lat = r.json()["features"][0]["center"]
                    return (lat, lon)
        # fallback demo coords
        return (40.7128, -74.0060)

    async def route_eta_minutes(self, origin: tuple[float,float], dest: tuple[float,float]) -> int:
        if MAPBOX_TOKEN:
            coords = f"{origin[1]},{origin[0]};{dest[1]},{dest[0]}"
            url = f"https://api.mapbox.com/directions/v5/mapbox/driving/{coords}"
            async with httpx.AsyncClient(timeout=10) as client:
                r = await client.get(url, params={"access_token": MAPBOX_TOKEN, "overview": "false"})
                if r.status_code == 200 and r.json().get("routes"):
                    sec = r.json()["routes"][0]["duration"]
                    return max(1, int(sec/60))
        # fallback: estimate by haversine @ 40km/h
        km = _haversine_km(origin, dest)
        return max(1, int((km/40.0)*60))

maps = MapsAdapter()
