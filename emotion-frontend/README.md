# Emotion Vision — Frontend

Dashboard for real-time facial emotion detection. **React 19 + Vite + TypeScript + Tailwind CSS v3**.
The app captures webcam frames, sends them to the FastAPI backend over a WebSocket, and displays
live emotions (bounding boxes + percentage bars).

## Running the app

### 1. Start the backend first (`../emotion-ai-backend`)

```powershell
cd ..\emotion-ai-backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Frontend (this folder)

```powershell
npm install      # first time only
npm run dev
```

Open `http://localhost:5173` in your browser and click **Start Detection** (allow camera access when prompted).

## Configuration

To override the backend WebSocket URL, create a `.env` file:

```
VITE_WS_URL=ws://127.0.0.1:8000/api/vision/ws/emotion
```

Frame rate and JPEG quality can be adjusted in `src/lib/config.ts`.

## Structure

```
src/
  App.tsx                     # main dashboard layout
  hooks/useEmotionStream.ts   # webcam capture + WebSocket + backpressure
  components/
    CameraView.tsx            # live video + bounding-box overlay (canvas)
    EmotionBars.tsx           # live % bar for each emotion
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
