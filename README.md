# Emotion Vision — Real-Time AI Emotion Detection

Full-stack real-time facial **emotion detection** app. Frames are captured from the webcam, a
**FastAPI** backend analyzes them over a WebSocket (mini-Xception model), and a **React**
frontend displays live emotions with bounding boxes and per-emotion percentage bars.

```
Emotion/
├── emotion-ai-backend/   # FastAPI + TensorFlow WebSocket API (Python)
└── emotion-frontend/     # React 19 + Vite + TypeScript + Tailwind dashboard
```

## Tech Stack

| Layer     | Tech                                                         |
|-----------|-------------------------------------------------------------|
| Backend   | FastAPI, Uvicorn, WebSockets, TensorFlow, OpenCV, NumPy     |
| Frontend  | React 19, Vite, TypeScript, Tailwind CSS v3                 |
| Model     | mini-Xception (`emotion-ai-backend/models/mini_xception.hdf5`) |

## Quick Start

> Two terminals are required: start the backend first, then the frontend.

### 1. Backend

```powershell
cd emotion-ai-backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env          # first time only
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

API check: http://127.0.0.1:8000  •  Docs: http://127.0.0.1:8000/docs

### 2. Frontend

```powershell
cd emotion-frontend
npm install                     # first time only
npm run dev
```

Open http://localhost:5173 in your browser and click **Start Detection** (allow camera access when prompted).

## API (reference)

WebSocket: `ws://127.0.0.1:8000/api/vision/ws/emotion`
- **Send:** base64 JPEG data-URL string (webcam frame)
- **Receive:** `{ faces_detected, predictions: [{ bbox, main_emotion, all_scores }] }`

## More Docs

- Backend details → [`emotion-ai-backend/README.md`](emotion-ai-backend/README.md)
- Frontend details → [`emotion-frontend/README.md`](emotion-frontend/README.md)
