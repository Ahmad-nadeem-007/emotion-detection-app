# Emotion Vision — Backend

Real-Time AI Emotion Detection API. **FastAPI + WebSockets + TensorFlow**. Receives webcam frames
(base64 JPEG) over a WebSocket, detects faces, and returns emotion scores.

## Setup

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env       # first time only
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

- Health check: http://127.0.0.1:8000
- Swagger docs: http://127.0.0.1:8000/docs

## Environment

`.env` (git-ignored, copy it from `.env.example`):

| Key   | Default       | Description                |
|-------|---------------|----------------------------|
| PORT  | `8000`        | Server port                |
| ENV   | `development` | Environment name           |

## Structure

```
app/
  main.py                 # FastAPI app + CORS + router mount
  config.py               # pydantic-settings (loaded from .env)
  routers/emotion.py      # WebSocket + REST endpoints
  services/emotion_service.py  # model load + face detect + prediction
models/
  mini_xception.hdf5      # trained emotion model (committed)
```

## API

WebSocket: `ws://127.0.0.1:8000/api/vision/ws/emotion`
- **Send:** base64 JPEG data-URL string (a single webcam frame)
- **Receive:** `{ faces_detected, predictions: [{ bbox, main_emotion, all_scores }] }`
