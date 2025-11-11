
from fastapi import APIRouter
router = APIRouter()

@router.get("/properties")
def list_properties():
    # placeholder
    return [{"id": "prop-1", "name": "Sunset Park Residences", "city": "Brooklyn"}]
