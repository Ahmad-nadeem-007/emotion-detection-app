// Backend WebSocket endpoint. Override via a .env file with VITE_WS_URL.
export const WS_URL =
  import.meta.env.VITE_WS_URL ?? 'ws://127.0.0.1:8000/api/vision/ws/emotion'

// How often to send a frame (throttle). ~7 fps by default.
export const FRAME_INTERVAL_MS = 140

// JPEG quality (0–1). Lower keeps the WebSocket payload light.
export const JPEG_QUALITY = 0.6
