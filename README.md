# Emotion Vision — Real-Time AI Emotion Detection

Full-stack real-time facial **emotion detection** app. Webcam se frames capture hote hain, ek
**FastAPI** backend WebSocket par un frames ko analyze karta hai (mini-Xception model), aur
**React** frontend live emotions — bounding boxes aur per-emotion percentage bars — dikhata hai.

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

> Do terminals chahiye — pehle backend, phir frontend.

### 1. Backend

```powershell
cd emotion-ai-backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env          # pehli baar
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

API check: http://127.0.0.1:8000  •  Docs: http://127.0.0.1:8000/docs

### 2. Frontend

```powershell
cd emotion-frontend
npm install                     # sirf pehli baar
npm run dev
```

Browser me http://localhost:5173 kholein aur **Start Detection** dabayein (camera permission allow karein).

## API (reference)

WebSocket: `ws://127.0.0.1:8000/api/vision/ws/emotion`
- **Send:** base64 JPEG data-URL string (webcam frame)
- **Receive:** `{ faces_detected, predictions: [{ bbox, main_emotion, all_scores }] }`

## More Docs

- Backend details → [`emotion-ai-backend/README.md`](emotion-ai-backend/README.md)
- Frontend details → [`emotion-frontend/README.md`](emotion-frontend/README.md)
