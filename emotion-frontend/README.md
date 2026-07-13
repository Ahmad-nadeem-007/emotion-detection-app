# Emotion Vision — Frontend

Real-time facial emotion detection ka dashboard. **React 19 + Vite + TypeScript + Tailwind CSS v3**.
Yeh app webcam se frames capture karke FastAPI backend ke WebSocket par bhejta hai aur live emotions
(bounding boxes + percentage bars) dikhata hai.

## Chalane ka tarika

### 1. Backend pehle start karein (`../emotion-ai-backend`)

```powershell
cd ..\emotion-ai-backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Frontend (yeh folder)

```powershell
npm install      # sirf pehli baar
npm run dev
```

Browser me `http://localhost:5173` kholein aur **Start Detection** dabayein (camera permission allow karein).

## Configuration

Backend ka WebSocket URL override karna ho to `.env` file banayein:

```
VITE_WS_URL=ws://127.0.0.1:8000/api/vision/ws/emotion
```

Frame rate / JPEG quality `src/lib/config.ts` me adjust kar sakte hain.

## Structure

```
src/
  App.tsx                     # main dashboard layout
  hooks/useEmotionStream.ts   # webcam capture + WebSocket + backpressure
  components/
    CameraView.tsx            # live video + bounding-box overlay (canvas)
    EmotionBars.tsx           # har emotion ka live % bar
    StatusPill.tsx            # connection status indicator
  lib/
    config.ts                 # WS URL, frame interval, JPEG quality
    types.ts                  # backend response types
    emotions.ts               # emotion colors + emojis
```

## Backend API (reference)

WebSocket: `ws://127.0.0.1:8000/api/vision/ws/emotion`
- **Send:** base64 JPEG data-URL string (webcam frame)
- **Receive:** `{ faces_detected, predictions: [{ bbox, main_emotion, all_scores }] }`
