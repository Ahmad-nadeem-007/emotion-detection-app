// Labels match the backend's emotion_labels order.
export type EmotionLabel =
  | 'Angry'
  | 'Disgust'
  | 'Fear'
  | 'Happy'
  | 'Sad'
  | 'Surprise'
  | 'Neutral'

interface EmotionMeta {
  emoji: string
  color: string // hex, used for dynamic bars and boxes via inline styles
  label: string
}

export const EMOTION_META: Record<string, EmotionMeta> = {
  Angry: { emoji: '😠', color: '#ef4444', label: 'Angry' },
  Disgust: { emoji: '🤢', color: '#22c55e', label: 'Disgust' },
  Fear: { emoji: '😨', color: '#a855f7', label: 'Fear' },
  Happy: { emoji: '😄', color: '#facc15', label: 'Happy' },
  Sad: { emoji: '😢', color: '#38bdf8', label: 'Sad' },
  Surprise: { emoji: '😲', color: '#fb923c', label: 'Surprise' },
  Neutral: { emoji: '😐', color: '#94a3b8', label: 'Neutral' },
}

export function emotionMeta(label: string): EmotionMeta {
  return EMOTION_META[label] ?? { emoji: '🙂', color: '#94a3b8', label }
}

// Fixed display order so the bars don't reorder between frames.
export const EMOTION_ORDER: EmotionLabel[] = [
  'Happy',
  'Neutral',
  'Surprise',
  'Sad',
  'Angry',
  'Fear',
  'Disgust',
]
