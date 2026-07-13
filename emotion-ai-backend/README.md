# Emotion Vision — Backend

Real-Time AI Emotion Detection API. **FastAPI + WebSockets + TensorFlow**. Webcam frames (base64 JPEG)
WebSocket par receive karke face detect karta hai aur emotion scores wapas bhejta hai.

## Setup

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env       # pehli baar
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

- Health check: http://127.0.0.1:8000
- Swagger docs: http://127.0.0.1:8000/docs

## Environment

`.env` (git-ignored — `.env.example` se copy karein):

| Key   | Default       | Description                |
|-------|---------------|----------------------------|
| PORT  | `8000`        | Server port                |
| ENV   | `development` | Environment name           |

## Structure

```
app/
  main.py                 # FastAPI app + CORS + router mount
  config.py               # pydantic-settings (.env se load)
  routers/emotion.py      # WebSocket + REST endpoints
  services/emotion_service.py  # model load + face detect + prediction
models/
  mini_xception.hdf5      # trained emotion model (committed)
```

## API

WebSocket: `ws://127.0.0.1:8000/api/vision/ws/emotion`
- **Send:** base64 JPEG data-URL string (ek webcam frame)
- **Receive:** `{ faces_detected, predictions: [{ bbox, main_emotion, all_scores }] }`
