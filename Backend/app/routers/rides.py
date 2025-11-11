
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.ws import manager

router = APIRouter()

@router.get("/{ride_id}/tracking")
def tracking(ride_id: str):
    # static placeholder; realtime via websocket below
    return {"ride_id": ride_id, "eta_minutes": 12, "state": "enroute_pickup"}

@router.websocket("/ws/{ride_id}")
async def ride_ws(websocket: WebSocket, ride_id: str):
    await manager.connect(ride_id, websocket)
    try:
        while True:
            data = await websocket.receive_json()
            # echo/broadcast to room
            await manager.broadcast(ride_id, {"type": "event", "ride_id": ride_id, **data})
    except WebSocketDisconnect:
        manager.disconnect(ride_id, websocket)
