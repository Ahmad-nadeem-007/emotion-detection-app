// Shape of the backend WebSocket response (see app/services/emotion_service.py).

export interface BBox {
  x: number
  y: number
  w: number
  h: number
}

export interface Prediction {
  bbox: BBox
  main_emotion: string
  all_scores: Record<string, number> // 0–100 percentages
}

export interface EmotionResult {
  faces_detected: number
  predictions: Prediction[]
  error?: string
}

export type ConnectionStatus = 'idle' | 'connecting' | 'live' | 'closed' | 'error'
