from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.emotion_service import emotion_service
import json

router = APIRouter(prefix="/api/vision", tags=["Vision"])


@router.websocket("/ws/emotion")
async def websocket_emotion_stream(websocket: WebSocket):
    await websocket.accept()
    print("[WS] Client connected.")
    try:
        while True:
            # Receive a base64 frame, run detection, send the result back.
            data = await websocket.receive_text()
            result = emotion_service.process_frame(data)
            await websocket.send_text(json.dumps(result))
    except WebSocketDisconnect:
        print("[WS] Client disconnected.")
